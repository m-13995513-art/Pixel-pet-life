import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addPetGrowthExp,
  addPlayerExp,
  applyNeedsTick,
  applySafeOfflineProgression,
  canPlaceFurniture,
  clampNeed,
  computeGrowthStage,
  evaluateNewAchievements,
  findOpenSpotForFurniture,
  getClaimableAchievements,
  getClaimableQuests,
  getDiscardRefundCoins,
  getInventoryTotalUnits,
  getPetMood,
  refreshDailyAndWeeklyQuests,
  TEEN_EXP_THRESHOLD,
  ADULT_EXP_THRESHOLD
} from './petSimulation';
import {
  adoptPetWithUniqueRoom,
  createNewSaveData,
  migrateSaveData,
  switchActivePetRoom,
  syncActivePetRoomToSave
} from './saveSystem';
import { PET_SPECIES } from '../data/pets';
import { createUniqueRoomForSpecies } from '../data/petRooms';
import { FOOD_ITEMS } from '../data/foods';
import { CLOTHING_ITEMS } from '../data/fashion';
import { FURNITURE_ITEMS, ROOM_THEMES, THEME_MAP } from '../data/furniture';
import { ACHIEVEMENT_DEFS, QUEST_DEFS, SPECIAL_EVENTS } from '../data/questsAndAchievements';

test('catalog completeness meets game scope requirements', () => {
  assert.ok(PET_SPECIES.length >= 37, `Expected >= 37 pets, got ${PET_SPECIES.length}`);
  assert.ok(FOOD_ITEMS.length >= 40, `Expected >= 40 foods, got ${FOOD_ITEMS.length}`);
  assert.ok(CLOTHING_ITEMS.length >= 80, `Expected >= 80 clothing items, got ${CLOTHING_ITEMS.length}`);
  assert.ok(FURNITURE_ITEMS.length >= 100, `Expected >= 100 furniture items, got ${FURNITURE_ITEMS.length}`);
  assert.ok(ROOM_THEMES.length >= 19, `Expected >= 19 themes, got ${ROOM_THEMES.length}`);
  assert.ok(QUEST_DEFS.length >= 100, `Expected >= 100 quests, got ${QUEST_DEFS.length}`);
  assert.ok(ACHIEVEMENT_DEFS.length >= 60, `Expected >= 60 achievements, got ${ACHIEVEMENT_DEFS.length}`);
  assert.equal(SPECIAL_EVENTS.length, 6);
});

test('needs clamping and gentle decay never kill pets', () => {
  assert.equal(clampNeed(-12), 0);
  assert.equal(clampNeed(150), 100);
  const next = applyNeedsTick(
    { hunger: 5, happiness: 5, cleanliness: 5, energy: 5, health: 10, friendship: 50 },
    36000 // 10 hours
  );
  assert.ok(next.health >= 15, 'Health must never drop to 0');
  assert.equal(next.hunger, 0);
});

test('offline progression is safely capped and restorative for energy', () => {
  const save = createNewSaveData();
  const pet = { ...save.pets[0], needs: { ...save.pets[0].needs, energy: 30, hunger: 80 } };
  const now = Date.now();
  const threeDaysAgo = now - 72 * 3600 * 1000;
  const { pet: updated, summary } = applySafeOfflineProgression(pet, now, threeDaysAgo);

  assert.ok(summary !== null);
  assert.equal(summary.cappedHours, 8);
  assert.ok(updated.needs.hunger >= 20, 'Hunger floor should remain safe');
  assert.ok(updated.needs.energy > 30, 'Offline rest should gently recover energy');
  assert.ok(updated.needs.health >= 35, 'Health floor must protect casual players');
});

test('pet growth stages evolve cleanly from baby -> teen -> adult', () => {
  assert.equal(computeGrowthStage(0), 'baby');
  assert.equal(computeGrowthStage(TEEN_EXP_THRESHOLD), 'teen');
  assert.equal(computeGrowthStage(ADULT_EXP_THRESHOLD), 'adult');

  const save = createNewSaveData();
  const babyPet = { ...save.pets[0], growthExp: TEEN_EXP_THRESHOLD - 10, stage: 'baby' as const };
  const res1 = addPetGrowthExp(babyPet, 20);
  assert.equal(res1.pet.stage, 'teen');
  assert.equal(res1.evolvedFrom, 'baby');

  const res2 = addPetGrowthExp(res1.pet, ADULT_EXP_THRESHOLD);
  assert.equal(res2.pet.stage, 'adult');
  assert.equal(res2.evolvedFrom, 'teen');
});

test('player EXP levels up cleanly with carry-over', () => {
  const res = addPlayerExp(1, 150, 100);
  assert.equal(res.level, 2);
  assert.equal(res.exp, 50);
  assert.equal(res.leveledUp, true);
});

test('furniture grid collision checks bounds, overlaps, and rug layering', () => {
  const layout = [
    { uid: 'f1', itemId: 'furn_paw_bed', gridX: 0, gridY: 0, flipped: false },
    { uid: 'r1', itemId: 'furn_rug_lavender', gridX: 4, gridY: 2, flipped: false }
  ];
  assert.equal(canPlaceFurniture('furn_cat_cushion', 1, 0, layout), false);
  assert.equal(canPlaceFurniture('furn_paw_bed', 15, 0, layout), false);
  assert.equal(canPlaceFurniture('furn_cat_cushion', 4, 2, layout), true);
  assert.equal(canPlaceFurniture('furn_paw_bed', 0, 0, layout, 'f1'), true);
  const open = findOpenSpotForFurniture('furn_nightstand', layout);
  assert.ok(open !== null);
});

test('daily quest refresh resets daily claims when local date changes without punishing players', () => {
  const save = createNewSaveData();
  save.claimedDailyDate = '2026-12-01';
  save.claimedQuests = ['q_daily_1', 'q_growth_1'];
  save.stats.daily_feed_count = 3;

  const refreshed = refreshDailyAndWeeklyQuests(save, new Date('2026-12-06T12:00:00'));
  assert.equal(refreshed.claimedDailyDate, '2026-12-06');
  assert.equal(refreshed.claimedQuests.includes('q_daily_1'), false);
  assert.equal(refreshed.claimedQuests.includes('q_growth_1'), true);
  assert.equal(refreshed.stats.daily_feed_count, 0);
});

test('achievement evaluation and save migration work reliably', () => {
  const save = createNewSaveData();
  save.stats.feed_count = 5;
  const newly = evaluateNewAchievements(save);
  assert.ok(newly.includes('ach_8'));
  assert.ok(newly.includes('ach_9'));

  const migrated = migrateSaveData(JSON.parse(JSON.stringify(save)));
  assert.ok(migrated !== null);
  assert.equal(migrated.pets[0].speciesId, 'cat_ragdoll');
});

test('pet mood calculation, discard refund, and inventory capacity total work accurately', () => {
  assert.equal(
    getPetMood({ hunger: 20, happiness: 90, cleanliness: 90, energy: 90, health: 100, friendship: 80 }),
    'hungry'
  );
  assert.equal(
    getPetMood({ hunger: 80, happiness: 92, cleanliness: 90, energy: 80, health: 100, friendship: 80 }),
    'super_happy'
  );
  assert.equal(getDiscardRefundCoins(100), 50);
  assert.equal(getDiscardRefundCoins(4), 5);

  const save = createNewSaveData();
  assert.ok(getInventoryTotalUnits(save) > 0);
});

test('batch claimable quests and achievements helpers return accurate pending rewards', () => {
  const save = createNewSaveData();
  save.stats.daily_feed_count = 3;
  save.stats.feed_count = 5;
  save.unlockedAchievements = ['ach_1', 'ach_8'];
  save.claimedAchievements = [];

  const claimableQuests = getClaimableQuests(save);
  const claimableAchs = getClaimableAchievements(save);
  assert.ok(claimableQuests.length >= 1);
  assert.equal(claimableAchs.length, 2);
});

test('all 37+ pet species generate valid, collision-free unique rooms and 9 iconic themes are distinct', () => {
  const signatures = new Set<string>();
  for (const sp of PET_SPECIES) {
    const room = createUniqueRoomForSpecies(sp.id, `uid_${sp.id}`);
    assert.ok(THEME_MAP[room.themeId], `Missing theme ${room.themeId} for ${sp.id}`);
    assert.ok(room.layout.length >= 8, `Expected rich layout for ${sp.id}, got ${room.layout.length}`);
    for (const placed of room.layout) {
      assert.equal(
        canPlaceFurniture(placed.itemId, placed.gridX, placed.gridY, room.layout, placed.uid),
        true,
        `Collision in room for ${sp.id} item ${placed.itemId} at (${placed.gridX},${placed.gridY})`
      );
    }
    const sig = `${room.themeId}:${room.layout.map((i) => `${i.itemId}@${i.gridX},${i.gridY}`).join('|')}`;
    signatures.add(sig);
  }
  assert.equal(signatures.size, PET_SPECIES.length, 'Every species should have a distinct room configuration');

  const iconicIds = [
    'dog_corgi',
    'cat_ragdoll',
    'rabbit_lop',
    'bear_honey',
    'bird_duckling',
    'aquatic_axolotl',
    'bear_panda',
    'rodent_hamster',
    'aquatic_penguin'
  ];
  const iconicThemes = new Set(iconicIds.map((id) => createUniqueRoomForSpecies(id, `u_${id}`).themeId));
  assert.equal(iconicThemes.size, 9, 'All 9 iconic species must map to 9 distinct signature themes');
});

test('adopting and switching pets preserves isolated per-pet room data without overwriting', () => {
  let save = createNewSaveData('dog_corgi', 'Milo');
  save.coins = 5000;
  const corgiUid = save.activePetUid;

  // Customize Corgi room wallpaper & lighting
  save = syncActivePetRoomToSave(save, {
    wallpaperThemeId: 'theme_starlight_obs',
    lightingPreset: 'warm'
  });

  // Adopt Axolotl and verify switch
  const adoptedAxolotl = adoptPetWithUniqueRoom(save, 'aquatic_axolotl', 'Bubbles', 'pet_axolotl_1');
  assert.ok(adoptedAxolotl !== null);
  save = adoptedAxolotl.save;
  assert.equal(save.activePetUid, 'pet_axolotl_1');
  assert.equal(save.activeThemeId, 'theme_axolotl_aqua');

  // Customize Axolotl floor
  save = syncActivePetRoomToSave(save, { floorThemeId: 'theme_penguin_ice', lightingPreset: 'dreamy' });

  // Switch back to Corgi -> Corgi's theme, wallpaper, and lighting must remain untouched!
  save = switchActivePetRoom(save, corgiUid);
  assert.equal(save.activePetUid, corgiUid);
  assert.equal(save.activeThemeId, 'theme_corgi_wood');
  assert.equal(save.roomByPetUid[corgiUid].wallpaperThemeId, 'theme_starlight_obs');
  assert.equal(save.roomByPetUid[corgiUid].lightingPreset, 'warm');

  // Switch back to Axolotl -> Axolotl's room & floor override remain intact!
  save = switchActivePetRoom(save, 'pet_axolotl_1');
  assert.equal(save.activeThemeId, 'theme_axolotl_aqua');
  assert.equal(save.roomByPetUid.pet_axolotl_1.floorThemeId, 'theme_penguin_ice');
  assert.equal(save.roomByPetUid.pet_axolotl_1.lightingPreset, 'dreamy');
});

test('v1 save migration automatically assigns unique rooms to every owned pet', () => {
  const v1 = createNewSaveData('cat_ragdoll', 'Mochi') as unknown as Record<string, unknown>;
  delete v1.roomByPetUid;
  const pets = [...(v1.pets as Array<Record<string, unknown>>), {
    uid: 'pet_legacy_panda',
    speciesId: 'bear_panda',
    nickname: 'Bamboo',
    gender: '♂',
    stage: 'baby',
    growthExp: 0,
    needs: { hunger: 80, happiness: 80, cleanliness: 80, energy: 80, health: 100, friendship: 50 },
    equipped: {},
    adoptedAt: 1,
    totalInteractions: 0,
    favoriteMemoryCount: 0
  }];
  v1.pets = pets;

  const migrated = migrateSaveData(v1);
  assert.ok(migrated !== null);
  assert.ok(migrated.roomByPetUid.pet_legacy_panda);
  assert.equal(migrated.roomByPetUid.pet_legacy_panda.themeId, 'theme_panda_bamboo');
});

