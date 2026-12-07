import { FURNITURE_MAP } from '../data/furniture';
import { PET_SPECIES_MAP } from '../data/pets';
import { ACHIEVEMENT_DEFS, QUEST_DEFS } from '../data/questsAndAchievements';
import {
  GrowthStage,
  OwnedPet,
  PetNeeds,
  PlacedFurniture,
  QuestDef,
  QuestMetric,
  SaveData
} from '../types/game';

export const ROOM_GRID_COLS = 16;
export const ROOM_FLOOR_ROWS = 7;
export const ROOM_WALL_ROWS = 4;

export const TEEN_EXP_THRESHOLD = 120;
export const ADULT_EXP_THRESHOLD = 380;

export function clampNeed(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value * 100) / 100));
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLocalWeekKey(date: Date = new Date()): string {
  const temp = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNum = temp.getDay() || 7;
  temp.setDate(temp.getDate() + 4 - dayNum);
  const yearStart = new Date(temp.getFullYear(), 0, 1);
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${temp.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function computeGrowthStage(exp: number): GrowthStage {
  if (exp >= ADULT_EXP_THRESHOLD) return 'adult';
  if (exp >= TEEN_EXP_THRESHOLD) return 'teen';
  return 'baby';
}

export function getNextStageExp(stage: GrowthStage): number {
  if (stage === 'baby') return TEEN_EXP_THRESHOLD;
  if (stage === 'teen') return ADULT_EXP_THRESHOLD;
  return ADULT_EXP_THRESHOLD;
}

export function applyNeedsTick(needs: PetNeeds, elapsedSeconds: number): PetNeeds {
  if (elapsedSeconds <= 0) return needs;
  // Cozy casual pacing: ~1 hunger/cleanliness every ~90-120 seconds, energy ~140s
  const mins = elapsedSeconds / 60;
  const hunger = clampNeed(needs.hunger - mins * 0.55);
  const cleanliness = clampNeed(needs.cleanliness - mins * 0.35);
  const energy = clampNeed(needs.energy - mins * 0.4);
  const happiness = clampNeed(
    needs.happiness - mins * (hunger < 25 || cleanliness < 25 ? 0.65 : 0.3)
  );
  // Health stays protected and gently recovers if well-cared-for, drops only slowly if neglected
  const wellCared = hunger > 45 && cleanliness > 45 && happiness > 45;
  const healthDelta = wellCared ? mins * 0.35 : hunger < 15 ? -mins * 0.35 : 0;
  const health = clampNeed(Math.max(15, needs.health + healthDelta));

  return {
    hunger,
    happiness,
    cleanliness,
    energy,
    health,
    friendship: clampNeed(needs.friendship)
  };
}

export interface OfflineSummary {
  elapsedMinutes: number;
  cappedHours: number;
  hungerLost: number;
  happinessLost: number;
  energyRecovered: number;
}

/**
 * Safe capped offline progression:
 * - Caps elapsed offline simulation at 8 hours max
 * - Pets never die or drop below safe floor (20% hunger/happiness/cleanliness, 30% health)
 * - Pet rests offline, slightly restoring energy if it was low!
 */
export function applySafeOfflineProgression(
  pet: OwnedPet,
  nowMs: number,
  lastSavedAtMs: number
): { pet: OwnedPet; summary: OfflineSummary | null } {
  const rawSeconds = Math.max(0, (nowMs - lastSavedAtMs) / 1000);
  if (rawSeconds < 120) {
    return { pet, summary: null };
  }

  const maxSeconds = 8 * 3600; // cap at 8 hours
  const simSeconds = Math.min(rawSeconds, maxSeconds);
  const hours = simSeconds / 3600;

  const hungerDrop = Math.min(35, hours * 4.5);
  const happyDrop = Math.min(30, hours * 3.5);
  const cleanDrop = Math.min(25, hours * 3.0);
  const energyGain = Math.min(40, hours * 8.0);

  const nextNeeds: PetNeeds = {
    hunger: Math.max(20, clampNeed(pet.needs.hunger - hungerDrop)),
    happiness: Math.max(25, clampNeed(pet.needs.happiness - happyDrop)),
    cleanliness: Math.max(25, clampNeed(pet.needs.cleanliness - cleanDrop)),
    energy: clampNeed(Math.min(100, pet.needs.energy + energyGain)),
    health: Math.max(35, clampNeed(pet.needs.health)),
    friendship: pet.needs.friendship
  };

  return {
    pet: { ...pet, needs: nextNeeds },
    summary: {
      elapsedMinutes: Math.round(rawSeconds / 60),
      cappedHours: Math.round(hours * 10) / 10,
      hungerLost: Math.round(pet.needs.hunger - nextNeeds.hunger),
      happinessLost: Math.round(pet.needs.happiness - nextNeeds.happiness),
      energyRecovered: Math.round(nextNeeds.energy - pet.needs.energy)
    }
  };
}

export function addPetGrowthExp(
  pet: OwnedPet,
  gainedExp: number
): { pet: OwnedPet; evolvedFrom: GrowthStage | null } {
  const nextExp = Math.max(0, pet.growthExp + Math.round(gainedExp));
  const nextStage = computeGrowthStage(nextExp);
  const evolvedFrom = nextStage !== pet.stage ? pet.stage : null;
  return {
    pet: {
      ...pet,
      growthExp: nextExp,
      stage: nextStage
    },
    evolvedFrom
  };
}

export function getPlayerLevelThreshold(level: number): number {
  return 200 + (level - 1) * 150;
}

export function addPlayerExp(
  level: number,
  exp: number,
  gained: number
): { level: number; exp: number; leveledUp: boolean } {
  let curLevel = level;
  let curExp = exp + Math.round(gained);
  let leveledUp = false;
  while (curExp >= getPlayerLevelThreshold(curLevel)) {
    curExp -= getPlayerLevelThreshold(curLevel);
    curLevel += 1;
    leveledUp = true;
  }
  return { level: curLevel, exp: curExp, leveledUp };
}

/**
 * Checks whether a furniture piece can be placed at (gridX, gridY) without
 * exceeding room bounds or colliding with same-layer furniture.
 */
export function canPlaceFurniture(
  itemId: string,
  gridX: number,
  gridY: number,
  layout: PlacedFurniture[],
  ignoreUid?: string
): boolean {
  const def = FURNITURE_MAP[itemId];
  if (!def) return false;

  const maxRows = def.placement === 'wall' ? ROOM_WALL_ROWS : ROOM_FLOOR_ROWS;
  if (gridX < 0 || gridY < 0) return false;
  if (gridX + def.width > ROOM_GRID_COLS) return false;
  if (gridY + def.height > maxRows) return false;

  for (const placed of layout) {
    if (ignoreUid && placed.uid === ignoreUid) continue;
    const other = FURNITURE_MAP[placed.itemId];
    if (!other) continue;
    // Rugs sit underneath floor items without colliding with floor items; wall items only collide with wall items
    if (other.placement !== def.placement) continue;

    const overlapX = gridX < placed.gridX + other.width && gridX + def.width > placed.gridX;
    const overlapY = gridY < placed.gridY + other.height && gridY + def.height > placed.gridY;
    if (overlapX && overlapY) return false;
  }

  return true;
}

export function findOpenSpotForFurniture(
  itemId: string,
  layout: PlacedFurniture[]
): { gridX: number; gridY: number } | null {
  const def = FURNITURE_MAP[itemId];
  if (!def) return null;
  const maxRows = def.placement === 'wall' ? ROOM_WALL_ROWS : ROOM_FLOOR_ROWS;
  for (let y = 0; y <= maxRows - def.height; y++) {
    for (let x = 0; x <= ROOM_GRID_COLS - def.width; x++) {
      if (canPlaceFurniture(itemId, x, y, layout)) {
        return { gridX: x, gridY: y };
      }
    }
  }
  return null;
}

export function getQuestProgressValue(save: SaveData, quest: QuestDef): number {
  const s = save.stats;
  if (quest.category === 'daily') {
    switch (quest.metric) {
      case 'feed_count': return s.daily_feed_count;
      case 'play_count': return s.daily_play_count;
      case 'bath_count': return s.daily_bath_count;
      case 'minigame_played': return s.daily_minigame_played;
      case 'pet_click_count': return s.daily_pet_click_count;
      case 'shop_buys': return s.daily_shop_buys;
      default: break;
    }
  }
  if (quest.category === 'weekly') {
    switch (quest.metric) {
      case 'minigame_played': return s.weekly_minigame_played;
      case 'feed_count': return s.weekly_feed_count;
      case 'coins_earned': return s.weekly_coins_earned;
      default: break;
    }
  }
  return getMetricValue(save, quest.metric);
}

export function getMetricValue(save: SaveData, metric: QuestMetric): number {
  const s = save.stats;
  switch (metric) {
    case 'feed_count': return s.feed_count;
    case 'play_count': return s.play_count;
    case 'bath_count': return s.bath_count;
    case 'brush_count': return s.brush_count;
    case 'sleep_count': return s.sleep_count;
    case 'pet_click_count': return s.pet_click_count;
    case 'minigame_played': return s.minigame_played;
    case 'minigame_wins': return s.minigame_wins;
    case 'coins_earned': return s.coins_earned;
    case 'shop_buys': return s.shop_buys;
    case 'furniture_placed': return Math.max(s.furniture_placed, save.roomLayout.length);
    case 'fashion_equipped': return s.fashion_equipped;
    case 'pets_owned': return save.pets.length;
    case 'foods_discovered': return save.discoveredFoods.length;
    case 'furniture_discovered': return save.discoveredFurniture.length;
    case 'fashion_discovered': return save.discoveredFashion.length;
    case 'pet_stage_teen': return save.pets.some((p) => p.stage === 'teen' || p.stage === 'adult') ? 1 : 0;
    case 'pet_stage_adult': return save.pets.some((p) => p.stage === 'adult') ? 1 : 0;
    case 'friendship_80': return save.pets.some((p) => p.needs.friendship >= 80) ? 1 : 0;
    case 'friendship_100': return save.pets.some((p) => p.needs.friendship >= 100) ? 1 : 0;
    case 'photo_taken': return s.photo_taken;
    case 'event_participated': return s.event_participated;
    case 'room_themes_owned': return save.ownedThemes.length;
  }
}

export function refreshDailyAndWeeklyQuests(save: SaveData, now: Date = new Date()): SaveData {
  const today = getLocalDateKey(now);
  const week = getLocalWeekKey(now);
  let changed = false;
  let claimedQuests = [...save.claimedQuests];
  const stats = { ...save.stats };

  if (save.claimedDailyDate !== today) {
    changed = true;
    claimedQuests = claimedQuests.filter((id) => !id.startsWith('q_daily_'));
    stats.daily_feed_count = 0;
    stats.daily_play_count = 0;
    stats.daily_bath_count = 0;
    stats.daily_minigame_played = 0;
    stats.daily_pet_click_count = 0;
    stats.daily_shop_buys = 0;
  }

  if (save.claimedWeeklyKey !== week) {
    changed = true;
    claimedQuests = claimedQuests.filter((id) => !id.startsWith('q_weekly_'));
    stats.weekly_minigame_played = 0;
    stats.weekly_feed_count = 0;
    stats.weekly_coins_earned = 0;
  }

  if (!changed) return save;
  return {
    ...save,
    claimedDailyDate: today,
    claimedWeeklyKey: week,
    claimedQuests,
    stats
  };
}

export function evaluateNewAchievements(save: SaveData): string[] {
  const newlyUnlocked: string[] = [];
  for (const ach of ACHIEVEMENT_DEFS) {
    if (save.unlockedAchievements.includes(ach.id)) continue;
    if (getMetricValue(save, ach.metric) >= ach.target) {
      newlyUnlocked.push(ach.id);
    }
  }
  return newlyUnlocked;
}

export function getClaimableQuests(save: SaveData): QuestDef[] {
  return QUEST_DEFS.filter(
    (q) => !save.claimedQuests.includes(q.id) && getQuestProgressValue(save, q) >= q.target
  );
}

export function getClaimableAchievements(save: SaveData) {
  return ACHIEVEMENT_DEFS.filter(
    (a) => save.unlockedAchievements.includes(a.id) && !save.claimedAchievements.includes(a.id)
  );
}

export function countClaimableQuests(save: SaveData): number {
  return getClaimableQuests(save).length;
}

export function countClaimableAchievements(save: SaveData): number {
  return getClaimableAchievements(save).length;
}

export function isFavoriteFood(speciesId: string, foodId: string): boolean {
  const sp = PET_SPECIES_MAP[speciesId];
  return sp ? sp.favoriteFoods.includes(foodId) : false;
}

export function isFavoriteToy(speciesId: string, toyId: string): boolean {
  const sp = PET_SPECIES_MAP[speciesId];
  return sp ? sp.favoriteToys.includes(toyId) : false;
}

export function getPetMood(
  needs: PetNeeds
): 'super_happy' | 'happy' | 'sleepy' | 'hungry' | 'dirty' | 'sad' {
  if (needs.hunger < 30) return 'hungry';
  if (needs.energy < 28) return 'sleepy';
  if (needs.cleanliness < 30) return 'dirty';
  if (needs.happiness < 35) return 'sad';
  if (needs.happiness >= 85 && needs.hunger >= 65 && needs.energy >= 55) return 'super_happy';
  return 'happy';
}

export function getDiscardRefundCoins(price: number): number {
  return Math.max(5, Math.round(price * 0.5));
}

export function getInventoryTotalUnits(save: Pick<SaveData, 'foodInventory' | 'furnitureInventory' | 'fashionInventory' | 'toyInventory' | 'collectiblesInventory'>): number {
  const foodQty = Object.values(save.foodInventory).reduce((s, n) => s + n, 0);
  const furnQty = Object.values(save.furnitureInventory).reduce((s, n) => s + n, 0);
  return (
    foodQty +
    furnQty +
    save.fashionInventory.length +
    save.toyInventory.length +
    save.collectiblesInventory.length
  );
}
