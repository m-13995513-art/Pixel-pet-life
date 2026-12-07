import { createUniqueRoomForSpecies } from '../data/petRooms';
import { PET_SPECIES_MAP } from '../data/pets';
import { OwnedPet, PetRoomState, PlacedFurniture, SaveData } from '../types/game';
import { getLocalDateKey, getLocalWeekKey } from './petSimulation';

export const SAVE_VERSION = 2;
export const SAVE_STORAGE_KEY = 'pixel_pet_life_save_v1';
export const PET_ROOM_STORAGE_PREFIX = 'pixel_pet_life_room_';

export interface StorageAdapter {
  load(): Promise<SaveData | null>;
  save(data: SaveData): Promise<void>;
  clear(): Promise<void>;
}

export function createStarterLayout(speciesId: string = 'cat_ragdoll'): PlacedFurniture[] {
  return createUniqueRoomForSpecies(speciesId, 'preview').layout;
}

export function getPetRoomStorageKey(petUid: string): string {
  return `${PET_ROOM_STORAGE_PREFIX}${petUid}`;
}

export function savePetRoomToStorage(room: PetRoomState): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(getPetRoomStorageKey(room.petUid), JSON.stringify(room));
  } catch (err) {
    console.warn('Failed to save pet room to localStorage:', err);
  }
}

export function loadPetRoomFromStorage(petUid: string): PetRoomState | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getPetRoomStorageKey(petUid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PetRoomState>;
    if (!parsed || !Array.isArray(parsed.layout) || !parsed.themeId) return null;
    return {
      petUid: parsed.petUid || petUid,
      speciesId: parsed.speciesId || 'cat_ragdoll',
      roomName: parsed.roomName || { zh: '专属宠物小屋', en: 'Cozy Pet Room' },
      themeId: parsed.themeId,
      wallpaperThemeId: parsed.wallpaperThemeId || parsed.themeId,
      floorThemeId: parsed.floorThemeId || parsed.themeId,
      lightingPreset: parsed.lightingPreset || 'auto',
      layout: parsed.layout,
      savedLayouts: Array.isArray(parsed.savedLayouts) ? parsed.savedLayouts : []
    };
  } catch {
    return null;
  }
}

export function deletePetRoomStorage(petUid: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(getPetRoomStorageKey(petUid));
  } catch {
    // ignore
  }
}

export function getActivePetRoom(save: SaveData): PetRoomState {
  const activePet = save.pets.find((p) => p.uid === save.activePetUid) || save.pets[0];
  const existing = save.roomByPetUid?.[activePet.uid];
  if (existing) return existing;
  return {
    petUid: activePet.uid,
    speciesId: activePet.speciesId,
    roomName: createUniqueRoomForSpecies(activePet.speciesId, activePet.uid, activePet.nickname).roomName,
    themeId: save.activeThemeId,
    wallpaperThemeId: save.activeThemeId,
    floorThemeId: save.activeThemeId,
    lightingPreset: 'auto',
    layout: save.roomLayout,
    savedLayouts: save.savedLayouts
  };
}

/**
 * Ensures `roomByPetUid[activePetUid]` stays synced with `activeThemeId`, `roomLayout`, and `savedLayouts`.
 */
export function syncActivePetRoomToSave(
  save: SaveData,
  roomPatch?: Partial<PetRoomState>
): SaveData {
  const activePet = save.pets.find((p) => p.uid === save.activePetUid) || save.pets[0];
  if (!activePet) return save;
  const current = getActivePetRoom(save);
  const updated: PetRoomState = {
    ...current,
    petUid: activePet.uid,
    speciesId: activePet.speciesId,
    themeId: save.activeThemeId,
    layout: save.roomLayout,
    savedLayouts: save.savedLayouts,
    ...roomPatch
  };
  return {
    ...save,
    activeThemeId: updated.themeId,
    roomLayout: updated.layout,
    savedLayouts: updated.savedLayouts,
    roomByPetUid: {
      ...save.roomByPetUid,
      [activePet.uid]: updated
    }
  };
}

/**
 * Switches to another owned pet's isolated room without ever overwriting the previous pet's room.
 */
export function switchActivePetRoom(save: SaveData, targetPetUid: string): SaveData {
  const targetPet = save.pets.find((p) => p.uid === targetPetUid);
  if (!targetPet) return save;

  // 1. Flush current active pet's room edits first
  const flushed = syncActivePetRoomToSave(save);
  const currentRoom = flushed.roomByPetUid[flushed.activePetUid];
  if (currentRoom) savePetRoomToStorage(currentRoom);

  // 2. Load target pet's room (from SaveData -> per-pet localStorage -> fresh signature generator)
  const targetRoom =
    flushed.roomByPetUid[targetPet.uid] ||
    loadPetRoomFromStorage(targetPet.uid) ||
    createUniqueRoomForSpecies(targetPet.speciesId, targetPet.uid, targetPet.nickname);

  savePetRoomToStorage(targetRoom);

  const ownedThemes = new Set(flushed.ownedThemes);
  ownedThemes.add(targetRoom.themeId);
  if (targetRoom.wallpaperThemeId) ownedThemes.add(targetRoom.wallpaperThemeId);
  if (targetRoom.floorThemeId) ownedThemes.add(targetRoom.floorThemeId);

  return {
    ...flushed,
    activePetUid: targetPet.uid,
    activeThemeId: targetRoom.themeId,
    roomLayout: targetRoom.layout.map((i) => ({ ...i })),
    savedLayouts: targetRoom.savedLayouts,
    ownedThemes: Array.from(ownedThemes),
    roomByPetUid: {
      ...flushed.roomByPetUid,
      [targetPet.uid]: targetRoom
    }
  };
}

/**
 * Adopts a brand-new pet and automatically provisions & activates its own unique signature room.
 */
export function adoptPetWithUniqueRoom(
  save: SaveData,
  speciesId: string,
  nickname: string,
  petUid: string = `pet_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
): { save: SaveData; adoptedPet: OwnedPet; room: PetRoomState } | null {
  const sp = PET_SPECIES_MAP[speciesId];
  if (!sp || save.coins < sp.adoptPrice) return null;

  const flushed = syncActivePetRoomToSave(save);
  const prevRoom = flushed.roomByPetUid[flushed.activePetUid];
  if (prevRoom) savePetRoomToStorage(prevRoom);

  const adoptedPet: OwnedPet = {
    uid: petUid,
    speciesId,
    nickname,
    gender: Math.random() > 0.5 ? '♀' : '♂',
    stage: 'baby',
    growthExp: 0,
    needs: { hunger: 85, happiness: 92, cleanliness: 90, energy: 90, health: 100, friendship: 60 },
    equipped: {},
    adoptedAt: Date.now(),
    totalInteractions: 0,
    favoriteMemoryCount: 1
  };

  const room = createUniqueRoomForSpecies(speciesId, petUid, nickname);
  savePetRoomToStorage(room);

  const ownedThemes = flushed.ownedThemes.includes(room.themeId)
    ? flushed.ownedThemes
    : [...flushed.ownedThemes, room.themeId];

  const discoveredFurn = new Set(flushed.discoveredFurniture);
  room.layout.forEach((f) => discoveredFurn.add(f.itemId));

  const nextSave: SaveData = {
    ...flushed,
    coins: flushed.coins - sp.adoptPrice,
    activePetUid: petUid,
    pets: [...flushed.pets, adoptedPet],
    ownedThemes,
    activeThemeId: room.themeId,
    roomLayout: room.layout.map((i) => ({ ...i })),
    savedLayouts: room.savedLayouts,
    roomByPetUid: {
      ...flushed.roomByPetUid,
      [petUid]: room
    },
    discoveredPets: flushed.discoveredPets.includes(speciesId)
      ? flushed.discoveredPets
      : [...flushed.discoveredPets, speciesId],
    discoveredFurniture: Array.from(discoveredFurn),
    memories: [
      ...flushed.memories,
      {
        id: `mem_${Date.now()}`,
        title: { zh: `迎接新伙伴 ${nickname}`, en: `Adopted ${nickname}` },
        caption: {
          zh: `${sp.breed.zh}入住了专属的「${room.roomName.zh}」！`,
          en: `${sp.breed.en} moved into ${room.roomName.en}!`
        },
        petUid,
        petName: nickname,
        timestamp: Date.now(),
        type: 'adoption'
      }
    ]
  };

  return { save: nextSave, adoptedPet, room };
}

export function createNewSaveData(starterSpeciesId = 'cat_ragdoll', customName?: string): SaveData {
  const now = Date.now();
  const starterUid = `pet_${now}_starter`;
  const sp = PET_SPECIES_MAP[starterSpeciesId];
  const starterNames: Record<string, string> = {
    cat_ragdoll: '奶糖',
    dog_corgi: '布丁',
    dog_shiba: '柴柴包',
    rabbit_lop: '垂耳棉花',
    bear_honey: '蜂蜜布朗',
    rodent_hamster: '小仓包',
    aquatic_penguin: '企鹅波波'
  };

  const nickname = customName || starterNames[starterSpeciesId] || sp?.name.zh || '奶糖';

  const starterPet: OwnedPet = {
    uid: starterUid,
    speciesId: starterSpeciesId,
    nickname,
    gender: '♀',
    stage: 'baby',
    growthExp: 45,
    needs: {
      hunger: 80,
      happiness: 90,
      cleanliness: 88,
      energy: 85,
      health: 100,
      friendship: 65
    },
    equipped: {},
    adoptedAt: now,
    totalInteractions: 1,
    favoriteMemoryCount: 1
  };

  const starterRoom = createUniqueRoomForSpecies(starterSpeciesId, starterUid, nickname);
  const ownedThemes = Array.from(new Set(['theme_lavender_cozy', starterRoom.themeId]));

  return {
    version: SAVE_VERSION,
    playerName: '小喵酱',
    playerLevel: 1,
    playerExp: 40,
    coins: 1200,
    eventTokens: 45,
    activePetUid: starterUid,
    pets: [starterPet],
    foodInventory: {
      food_chicken_bowl: 4,
      food_salmon_bento: 2,
      food_fish_cookie: 5,
      food_warm_milk: 3,
      food_fresh_carrot: 3,
      food_strawberry_shortcake: 2
    },
    fashionInventory: [
      'hat_beret_plum',
      'cloth_lavender_tee',
      'acc_red_scarf',
      'glass_round_gold'
    ],
    furnitureInventory: {
      furn_pink_armchair: 1,
      furn_plant_sunflower: 1,
      furn_yarn_basket: 1
    },
    toyInventory: ['toy_yarn_ball', 'toy_plush_fish', 'toy_tennis_ball'],
    collectiblesInventory: [],
    ownedThemes,
    activeThemeId: starterRoom.themeId,
    roomLayout: starterRoom.layout,
    savedLayouts: starterRoom.savedLayouts,
    roomByPetUid: {
      [starterUid]: starterRoom
    },
    discoveredPets: [starterSpeciesId],
    discoveredFoods: [
      'food_chicken_bowl',
      'food_salmon_bento',
      'food_fish_cookie',
      'food_warm_milk',
      'food_fresh_carrot',
      'food_strawberry_shortcake'
    ],
    discoveredFurniture: Array.from(new Set(starterRoom.layout.map((p) => p.itemId))),
    discoveredFashion: ['hat_beret_plum', 'cloth_lavender_tee', 'acc_red_scarf', 'glass_round_gold'],
    discoveredToys: ['toy_yarn_ball', 'toy_plush_fish', 'toy_tennis_ball'],
    claimedQuests: [],
    claimedDailyDate: getLocalDateKey(),
    claimedWeeklyKey: getLocalWeekKey(),
    unlockedAchievements: ['ach_1'],
    claimedAchievements: [],
    claimedCollectionMilestones: [],
    activeEventId: null,
    highScores: {
      food_catch: 0,
      ball_catch: 0,
      memory_match: 0,
      jump_challenge: 0,
      fishing: 0,
      garden_match: 0,
      pet_racing: 0,
      rhythm_tap: 0
    },
    memories: [
      {
        id: `mem_${now}_welcome`,
        title: { zh: '温暖新家的第一天', en: 'First Cozy Day Home' },
        caption: {
          zh: `推开「${starterRoom.roomName.zh}」的大门，与 ${nickname} 开启 PIXEL PET LIFE！`,
          en: `Stepped into ${starterRoom.roomName.en} and met ${nickname}!`
        },
        petUid: starterUid,
        petName: starterPet.nickname,
        timestamp: now,
        type: 'adoption'
      }
    ],
    stats: {
      feed_count: 0,
      play_count: 0,
      bath_count: 0,
      brush_count: 0,
      sleep_count: 0,
      pet_click_count: 0,
      minigame_played: 0,
      minigame_wins: 0,
      coins_earned: 0,
      shop_buys: 0,
      furniture_placed: starterRoom.layout.length,
      fashion_equipped: 0,
      photo_taken: 0,
      event_participated: 0,
      daily_feed_count: 0,
      daily_play_count: 0,
      daily_bath_count: 0,
      daily_minigame_played: 0,
      daily_pet_click_count: 0,
      daily_shop_buys: 0,
      weekly_minigame_played: 0,
      weekly_feed_count: 0,
      weekly_coins_earned: 0
    },
    settings: {
      language: 'zh',
      masterVolume: 0.7,
      bgmVolume: 0.45,
      sfxVolume: 0.75,
      muted: false,
      reducedAnimations: false,
      showParticles: true,
      timeMode: 'auto'
    },
    lastSavedAt: now
  };
}

export function migrateSaveData(raw: unknown): SaveData | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<SaveData>;
  if (!Array.isArray(candidate.pets) || candidate.pets.length === 0) return null;
  const firstPet = candidate.pets[0];
  const base = createNewSaveData(firstPet?.speciesId || 'cat_ragdoll', firstPet?.nickname);

  const activeUid = candidate.activePetUid || firstPet.uid;
  const rawRooms = (candidate.roomByPetUid || {}) as Record<string, PetRoomState>;
  const hydratedRooms: Record<string, PetRoomState> = {};
  const themeSet = new Set(candidate.ownedThemes || base.ownedThemes);

  for (const pet of candidate.pets) {
    const storedInFile = loadPetRoomFromStorage(pet.uid);
    const existing = rawRooms[pet.uid] || storedInFile;
    if (existing) {
      hydratedRooms[pet.uid] = {
        ...existing,
        petUid: pet.uid,
        speciesId: pet.speciesId,
        wallpaperThemeId: existing.wallpaperThemeId || existing.themeId,
        floorThemeId: existing.floorThemeId || existing.themeId,
        lightingPreset: existing.lightingPreset || 'auto'
      };
    } else if (pet.uid === activeUid && Array.isArray(candidate.roomLayout) && candidate.activeThemeId) {
      const generated = createUniqueRoomForSpecies(pet.speciesId, pet.uid, pet.nickname);
      hydratedRooms[pet.uid] = {
        ...generated,
        themeId: candidate.activeThemeId,
        wallpaperThemeId: candidate.activeThemeId,
        floorThemeId: candidate.activeThemeId,
        layout: candidate.roomLayout,
        savedLayouts: candidate.savedLayouts || generated.savedLayouts
      };
    } else {
      hydratedRooms[pet.uid] = createUniqueRoomForSpecies(pet.speciesId, pet.uid, pet.nickname);
    }
    themeSet.add(hydratedRooms[pet.uid].themeId);
  }

  const activeRoom = hydratedRooms[activeUid] || hydratedRooms[firstPet.uid];

  return {
    ...base,
    ...candidate,
    version: SAVE_VERSION,
    activePetUid: activeUid,
    ownedThemes: Array.from(themeSet),
    activeThemeId: activeRoom.themeId,
    roomLayout: activeRoom.layout,
    savedLayouts: activeRoom.savedLayouts,
    roomByPetUid: hydratedRooms,
    stats: { ...base.stats, ...(candidate.stats || {}) },
    settings: { ...base.settings, ...(candidate.settings || {}) },
    highScores: { ...base.highScores, ...(candidate.highScores || {}) }
  };
}

export function saveToLocalStorage(data: SaveData): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const synced = syncActivePetRoomToSave(data);
    const payload: SaveData = { ...synced, lastSavedAt: Date.now() };
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
    Object.values(payload.roomByPetUid).forEach((room) => {
      savePetRoomToStorage(room);
    });
  } catch (err) {
    console.warn('Failed to save game state to localStorage:', err);
  }
}

export function loadFromLocalStorage(): SaveData | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return migrateSaveData(parsed);
  } catch (err) {
    console.warn('Failed to load save data:', err);
    return null;
  }
}

export function listSaveSlots(): Array<{
  slotId: string;
  meta: {
    slotId: string;
    savedAt: number;
    playerName: string;
    playerLevel: number;
    petName: string;
    petSpeciesId: string;
    coins: number;
  } | null;
}> {
  const slots = ['slot_1', 'slot_2', 'slot_3'];
  return slots.map((slotId) => {
    try {
      const raw = localStorage.getItem(`pixel_pet_life_${slotId}`);
      if (!raw) return { slotId, meta: null };
      const parsed = migrateSaveData(JSON.parse(raw));
      if (!parsed) return { slotId, meta: null };
      const activePet = parsed.pets.find((p) => p.uid === parsed.activePetUid) || parsed.pets[0];
      return {
        slotId,
        meta: {
          slotId,
          savedAt: parsed.lastSavedAt,
          playerName: parsed.playerName,
          playerLevel: parsed.playerLevel,
          petName: activePet?.nickname || 'Pet',
          petSpeciesId: activePet?.speciesId || 'cat_ragdoll',
          coins: parsed.coins
        }
      };
    } catch {
      return { slotId, meta: null };
    }
  });
}

export function saveToSlot(slotId: string, data: SaveData): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const synced = syncActivePetRoomToSave(data);
    const payload: SaveData = { ...synced, lastSavedAt: Date.now() };
    localStorage.setItem(`pixel_pet_life_${slotId}`, JSON.stringify(payload));
  } catch (err) {
    console.warn('Failed to save slot:', err);
  }
}

export function loadFromSlot(slotId: string): SaveData | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`pixel_pet_life_${slotId}`);
    if (!raw) return null;
    const migrated = migrateSaveData(JSON.parse(raw));
    if (migrated) {
      Object.values(migrated.roomByPetUid).forEach((room) => savePetRoomToStorage(room));
    }
    return migrated;
  } catch {
    return null;
  }
}

export function deleteSlot(slotId: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(`pixel_pet_life_${slotId}`);
  } catch {
    // ignore
  }
}

export const localStorageAdapter: StorageAdapter = {
  async load() {
    return loadFromLocalStorage();
  },
  async save(data: SaveData) {
    saveToLocalStorage(data);
  },
  async clear() {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(SAVE_STORAGE_KEY);
  }
};
