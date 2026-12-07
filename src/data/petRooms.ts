import { PET_SPECIES_MAP } from './pets';
import { FURNITURE_MAP, THEME_MAP } from './furniture';
import {
  PetCategory,
  PetRoomState,
  PlacedFurniture,
  RoomBgmMotif,
  RoomTheme
} from '../types/game';

interface BlueprintPlacement {
  itemId: string;
  gridX: number;
  gridY: number;
  flipped?: boolean;
}

interface SpeciesRoomBlueprint {
  themeId: string;
  roomName: { zh: string; en: string };
  items: BlueprintPlacement[];
}

const ROOM_GRID_COLS = 16;
const ROOM_FLOOR_ROWS = 7;
const ROOM_WALL_ROWS = 4;

function canPlaceLocal(
  itemId: string,
  gridX: number,
  gridY: number,
  layout: PlacedFurniture[]
): boolean {
  const def = FURNITURE_MAP[itemId];
  if (!def) return false;
  const maxRows = def.placement === 'wall' ? ROOM_WALL_ROWS : ROOM_FLOOR_ROWS;
  if (gridX < 0 || gridY < 0) return false;
  if (gridX + def.width > ROOM_GRID_COLS) return false;
  if (gridY + def.height > maxRows) return false;

  for (const placed of layout) {
    const other = FURNITURE_MAP[placed.itemId];
    if (!other || other.placement !== def.placement) continue;
    const overlapX = gridX < placed.gridX + other.width && gridX + def.width > placed.gridX;
    const overlapY = gridY < placed.gridY + other.height && gridY + def.height > placed.gridY;
    if (overlapX && overlapY) return false;
  }
  return true;
}

function buildSafeLayout(prefix: string, specs: BlueprintPlacement[]): PlacedFurniture[] {
  const out: PlacedFurniture[] = [];
  specs.forEach((spec, idx) => {
    if (canPlaceLocal(spec.itemId, spec.gridX, spec.gridY, out)) {
      out.push({
        uid: `${prefix}_${idx}_${spec.itemId}`,
        itemId: spec.itemId,
        gridX: spec.gridX,
        gridY: spec.gridY,
        flipped: Boolean(spec.flipped)
      });
    }
  });
  return out;
}

/**
 * 9 Iconic Signature Rooms + Species-Tailored Room Blueprints
 */
const SIGNATURE_BLUEPRINTS: Record<string, SpeciesRoomBlueprint> = {
  dog_corgi: {
    themeId: 'theme_corgi_wood',
    roomName: { zh: '柯基暖木犬舍卧室', en: "Corgi's Warm Wood Bedroom" },
    items: [
      { itemId: 'furn_wall_landscape', gridX: 1, gridY: 1 },
      { itemId: 'furn_wall_ribbons', gridX: 4, gridY: 0 },
      { itemId: 'furn_window_star', gridX: 7, gridY: 1 },
      { itemId: 'furn_wall_shelf_stars', gridX: 11, gridY: 1 },
      { itemId: 'furn_rug_paw', gridX: 6, gridY: 4 },
      { itemId: 'furn_blue_paw_sofa', gridX: 1, gridY: 1 },
      { itemId: 'furn_lamp_table', gridX: 4, gridY: 1 },
      { itemId: 'furn_nightstand', gridX: 9, gridY: 2 },
      { itemId: 'furn_dog_house', gridX: 11, gridY: 2 },
      { itemId: 'furn_blue_food_bowl', gridX: 2, gridY: 5 },
      { itemId: 'furn_blue_water_bowl', gridX: 3, gridY: 5 },
      { itemId: 'furn_bone_toy', gridX: 11, gridY: 5 },
      { itemId: 'furn_plant_sunflower', gridX: 14, gridY: 3 },
      { itemId: 'furn_treasure_chest', gridX: 13, gridY: 5 }
    ]
  },
  cat_ragdoll: {
    themeId: 'theme_kitty_pastel',
    roomName: { zh: '粉梦布偶猫咪卧室', en: "Mochi's Pastel Kitty Room" },
    items: [
      { itemId: 'furn_plant_hanging', gridX: 1, gridY: 0 },
      { itemId: 'furn_wall_paw_frame', gridX: 4, gridY: 1 },
      { itemId: 'furn_window_round', gridX: 6, gridY: 1 },
      { itemId: 'furn_wall_mirror', gridX: 10, gridY: 0 },
      { itemId: 'furn_rug_heart', gridX: 6, gridY: 4 },
      { itemId: 'furn_kitty_face_bed', gridX: 1, gridY: 2 },
      { itemId: 'furn_fish_tank', gridX: 4, gridY: 1 },
      { itemId: 'furn_dresser_pastel', gridX: 9, gridY: 1 },
      { itemId: 'furn_cat_tree_tall', gridX: 12, gridY: 1 },
      { itemId: 'furn_pink_heart_bowl', gridX: 3, gridY: 5 },
      { itemId: 'furn_blue_water_bowl', gridX: 4, gridY: 5 },
      { itemId: 'furn_yarn_basket', gridX: 10, gridY: 5 },
      { itemId: 'furn_plant_tulip', gridX: 14, gridY: 5 }
    ]
  },
  rabbit_lop: {
    themeId: 'theme_bunny_garden',
    roomName: { zh: '魔法胡萝卜花园屋', en: "Velvet's Carrot Garden" },
    items: [
      { itemId: 'furn_plant_hanging', gridX: 3, gridY: 0 },
      { itemId: 'furn_vine_window', gridX: 6, gridY: 0 },
      { itemId: 'furn_fairy_lights', gridX: 10, gridY: 0 },
      { itemId: 'furn_rug_cloud', gridX: 6, gridY: 4 },
      { itemId: 'furn_plant_sakura', gridX: 0, gridY: 1 },
      { itemId: 'furn_berry_basket', gridX: 2, gridY: 2 },
      { itemId: 'furn_carrot_house', gridX: 11, gridY: 1 },
      { itemId: 'furn_plant_tulip', gridX: 1, gridY: 5 },
      { itemId: 'furn_plant_sunflower', gridX: 14, gridY: 3 },
      { itemId: 'furn_blue_food_bowl', gridX: 4, gridY: 5 },
      { itemId: 'furn_flower_fountain', gridX: 5, gridY: 5 },
      { itemId: 'furn_carrot_toy', gridX: 11, gridY: 5 }
    ]
  },
  bear_honey: {
    themeId: 'theme_bear_cabin',
    roomName: { zh: '蜂蜜原木小熊屋', en: "Barnaby's Honey Cabin" },
    items: [
      { itemId: 'furn_wall_landscape', gridX: 2, gridY: 1 },
      { itemId: 'furn_window_star', gridX: 5, gridY: 1 },
      { itemId: 'furn_wall_shelf_stars', gridX: 9, gridY: 1 },
      { itemId: 'furn_rug_lavender', gridX: 5, gridY: 4 },
      { itemId: 'furn_bear_bed', gridX: 1, gridY: 1 },
      { itemId: 'furn_lamp_table', gridX: 4, gridY: 1 },
      { itemId: 'furn_honey_pot', gridX: 0, gridY: 4 },
      { itemId: 'furn_bookshelf_tall', gridX: 9, gridY: 1 },
      { itemId: 'furn_teepee_tent', gridX: 12, gridY: 1 },
      { itemId: 'furn_blue_food_bowl', gridX: 3, gridY: 5 },
      { itemId: 'furn_blue_water_bowl', gridX: 4, gridY: 5 },
      { itemId: 'furn_tea_table', gridX: 11, gridY: 5 }
    ]
  },
  bird_duckling: {
    themeId: 'theme_duck_splash',
    roomName: { zh: '蔚蓝泡泡戏水屋', en: "Waddles' Splash Room" },
    items: [
      { itemId: 'furn_wall_paw_frame', gridX: 4, gridY: 1 },
      { itemId: 'furn_window_porthole', gridX: 7, gridY: 1 },
      { itemId: 'furn_wall_mirror', gridX: 11, gridY: 0 },
      { itemId: 'furn_rug_flower', gridX: 6, gridY: 4 },
      { itemId: 'furn_toast_cushion', gridX: 2, gridY: 1 },
      { itemId: 'furn_duck_pool', gridX: 1, gridY: 3 },
      { itemId: 'furn_nightstand', gridX: 5, gridY: 1 },
      { itemId: 'furn_decor_bathtub', gridX: 11, gridY: 2 },
      { itemId: 'furn_rubber_duck_toy', gridX: 10, gridY: 5 },
      { itemId: 'furn_melon_bowl', gridX: 12, gridY: 5 },
      { itemId: 'furn_blue_food_bowl', gridX: 13, gridY: 5 },
      { itemId: 'furn_plant_sunflower', gridX: 14, gridY: 4 }
    ]
  },
  aquatic_axolotl: {
    themeId: 'theme_axolotl_aqua',
    roomName: { zh: '梦幻深海珊瑚寝宫', en: "Bubbles' Deep Aquarium" },
    items: [
      { itemId: 'furn_wall_paw_frame', gridX: 4, gridY: 1 },
      { itemId: 'furn_window_porthole', gridX: 9, gridY: 0 },
      { itemId: 'furn_jellyfish_lamp', gridX: 13, gridY: 0 },
      { itemId: 'furn_rug_lavender', gridX: 6, gridY: 4 },
      { itemId: 'furn_coral_cluster', gridX: 0, gridY: 1 },
      { itemId: 'furn_shell_bed', gridX: 3, gridY: 1 },
      { itemId: 'furn_bubble_orb_tank', gridX: 1, gridY: 3 },
      { itemId: 'furn_fish_tank', gridX: 5, gridY: 1 },
      { itemId: 'furn_clam_bed', gridX: 11, gridY: 2 },
      { itemId: 'furn_coral_cluster', gridX: 14, gridY: 1 },
      { itemId: 'furn_fish_dish', gridX: 3, gridY: 5 },
      { itemId: 'furn_flower_fountain', gridX: 4, gridY: 5 }
    ]
  },
  bear_panda: {
    themeId: 'theme_panda_bamboo',
    roomName: { zh: '翠竹雅韵熊猫居', en: "Bamboo's Sanctuary" },
    items: [
      { itemId: 'furn_plant_hanging', gridX: 3, gridY: 0 },
      { itemId: 'furn_window_round', gridX: 6, gridY: 1 },
      { itemId: 'furn_panda_scroll', gridX: 12, gridY: 0 },
      { itemId: 'furn_rug_tatami', gridX: 5, gridY: 4 },
      { itemId: 'furn_bamboo_clump', gridX: 0, gridY: 1 },
      { itemId: 'furn_bamboo_bed', gridX: 2, gridY: 2 },
      { itemId: 'furn_plant_bamboo', gridX: 10, gridY: 1 },
      { itemId: 'furn_bamboo_clump', gridX: 14, gridY: 1 },
      { itemId: 'furn_tea_table', gridX: 11, gridY: 4 },
      { itemId: 'furn_bamboo_feeder', gridX: 3, gridY: 5 },
      { itemId: 'furn_stool_mushroom', gridX: 12, gridY: 5 }
    ]
  },
  rodent_hamster: {
    themeId: 'theme_hamster_burrow',
    roomName: { zh: '松果跑轮仓鼠窝', en: "Pipkin's Nut Burrow" },
    items: [
      { itemId: 'furn_wall_shelf_stars', gridX: 1, gridY: 1 },
      { itemId: 'furn_window_star', gridX: 4, gridY: 1 },
      { itemId: 'furn_wall_tubes', gridX: 9, gridY: 0 },
      { itemId: 'furn_rug_check', gridX: 5, gridY: 4 },
      { itemId: 'furn_bookshelf_tall', gridX: 1, gridY: 1 },
      { itemId: 'furn_lamp_table', gridX: 3, gridY: 2 },
      { itemId: 'furn_hamster_wheel', gridX: 4, gridY: 2 },
      { itemId: 'furn_burrow_house', gridX: 10, gridY: 2 },
      { itemId: 'furn_plant_sunflower', gridX: 13, gridY: 3 },
      { itemId: 'furn_blue_food_bowl', gridX: 4, gridY: 5 },
      { itemId: 'furn_blue_water_bowl', gridX: 5, gridY: 5 },
      { itemId: 'furn_stool_mushroom', gridX: 12, gridY: 5 }
    ]
  },
  aquatic_penguin: {
    themeId: 'theme_penguin_ice',
    roomName: { zh: '冰雪水晶企鹅宫殿', en: "Pingu's Ice Palace" },
    items: [
      { itemId: 'furn_wall_mirror', gridX: 2, gridY: 0 },
      { itemId: 'furn_star_mobile', gridX: 5, gridY: 0 },
      { itemId: 'furn_snowflake_window', gridX: 7, gridY: 0 },
      { itemId: 'furn_rug_snow', gridX: 5, gridY: 4 },
      { itemId: 'furn_decor_snowman', gridX: 1, gridY: 1 },
      { itemId: 'furn_snow_globe_lamp', gridX: 2, gridY: 2 },
      { itemId: 'furn_ice_slide', gridX: 3, gridY: 2 },
      { itemId: 'furn_igloo_bed', gridX: 11, gridY: 2 },
      { itemId: 'furn_snow_pals', gridX: 11, gridY: 5 },
      { itemId: 'furn_fish_dish', gridX: 3, gridY: 5 },
      { itemId: 'furn_blue_water_bowl', gridX: 4, gridY: 5 }
    ]
  }
};

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const SPECIES_THEME_OVERRIDES: Record<string, string> = {
  cat_orange: 'theme_lavender_cozy',
  cat_calico: 'theme_sakura_tea',
  cat_siamese: 'theme_kitty_pastel',
  cat_british: 'theme_lavender_cozy',
  cat_scottish: 'theme_kitty_pastel',
  cat_nebula: 'theme_starlight_obs',
  dog_shiba: 'theme_corgi_wood',
  dog_poodle: 'theme_kitty_pastel',
  dog_husky: 'theme_penguin_ice',
  dog_golden: 'theme_meadow_cottage',
  dog_dalmatian: 'theme_retro_arcade',
  rabbit_angora: 'theme_sakura_tea',
  rabbit_matcha: 'theme_meadow_cottage',
  rabbit_moon: 'theme_starlight_obs',
  rabbit_choco: 'theme_bear_cabin',
  bear_polar: 'theme_penguin_ice',
  bear_redpanda: 'theme_panda_bamboo',
  bear_gummy: 'theme_kitty_pastel',
  bird_cockatiel: 'theme_meadow_cottage',
  bird_bluebird: 'theme_duck_splash',
  bird_owl: 'theme_starlight_obs',
  bird_phoenix: 'theme_lunar_lantern',
  fantasy_dragon: 'theme_starlight_obs',
  fantasy_unicorn: 'theme_kitty_pastel',
  fantasy_fox: 'theme_sakura_tea',
  fantasy_slime: 'theme_retro_arcade',
  aquatic_otter: 'theme_beach_bungalow',
  aquatic_seal: 'theme_coral_suite'
};

const CATEGORY_DEFAULT_THEME: Record<PetCategory, string> = {
  dogs: 'theme_corgi_wood',
  cats: 'theme_kitty_pastel',
  rabbits: 'theme_bunny_garden',
  bears: 'theme_bear_cabin',
  birds: 'theme_duck_splash',
  fantasy: 'theme_starlight_obs',
  aquatic: 'theme_axolotl_aqua'
};

function generateScalableRoomBlueprint(speciesId: string): SpeciesRoomBlueprint {
  const sp = PET_SPECIES_MAP[speciesId];
  if (!sp) return SIGNATURE_BLUEPRINTS.cat_ragdoll;

  const h = hashString(speciesId);
  const themeId = SPECIES_THEME_OVERRIDES[speciesId] || CATEGORY_DEFAULT_THEME[sp.category] || 'theme_lavender_cozy';

  const bedsByCategory: Record<PetCategory, string[]> = {
    dogs: ['furn_paw_bed', 'furn_dog_house', 'furn_toast_cushion', 'furn_cloud_bed'],
    cats: ['furn_kitty_face_bed', 'furn_cat_cushion', 'furn_royal_canopy', 'furn_sakura_futon'],
    rabbits: ['furn_carrot_house', 'furn_berry_basket', 'furn_leaf_hammock', 'furn_moon_cradle'],
    bears: ['furn_bear_bed', 'furn_bamboo_bed', 'furn_burrow_house', 'furn_kotatsu'],
    birds: ['furn_cloud_bed', 'furn_toast_cushion', 'furn_leaf_hammock', 'furn_royal_canopy'],
    fantasy: ['furn_moon_cradle', 'furn_royal_canopy', 'furn_shell_bed', 'furn_cloud_bed'],
    aquatic: ['furn_clam_bed', 'furn_shell_bed', 'furn_igloo_bed', 'furn_cloud_bed']
  };

  const rugs = [
    'furn_rug_lavender',
    'furn_rug_heart',
    'furn_rug_star',
    'furn_rug_paw',
    'furn_rug_flower',
    'furn_rug_check',
    'furn_rug_cloud',
    'furn_rug_rainbow',
    'furn_rug_tatami',
    'furn_rug_snow'
  ];

  const toys = [
    'furn_cat_tree_tall',
    'furn_mini_slide',
    'furn_swing_stand',
    'furn_arcade_cab',
    'furn_piano_toy',
    'furn_plush_pile',
    'furn_music_box',
    'furn_tunnel_play',
    'furn_duck_pool',
    'furn_hamster_wheel'
  ];

  const tables = [
    'furn_tv_console',
    'furn_bookshelf_tall',
    'furn_tea_table',
    'furn_study_desk',
    'furn_fireplace',
    'furn_bakery_counter',
    'furn_dresser_pastel',
    'furn_fish_tank'
  ];

  const plants = [
    'furn_plant_monstera',
    'furn_plant_sunflower',
    'furn_plant_bamboo',
    'furn_plant_tulip',
    'furn_plant_lavender',
    'furn_plant_succulent',
    'furn_plant_sakura'
  ];

  const lamps = [
    'furn_lamp_table',
    'furn_lamp_floor',
    'furn_lamp_moon',
    'furn_lamp_mushroom',
    'furn_candle_cluster'
  ];

  const windows = ['furn_window_star', 'furn_window_round', 'furn_window_porthole', 'furn_vine_window'];
  const wallAccents = [
    'furn_wall_landscape',
    'furn_wall_paw_frame',
    'furn_wall_shelf_stars',
    'furn_wall_clock',
    'furn_wall_garland',
    'furn_wall_poster_pixel',
    'furn_wall_mirror',
    'furn_fairy_lights'
  ];

  const bedList = bedsByCategory[sp.category] || bedsByCategory.cats;
  const bedId = bedList[h % bedList.length];
  const rugId = rugs[(h >> 2) % rugs.length];
  const toyId = toys[(h >> 4) % toys.length];
  const tableId = tables[(h >> 6) % tables.length];
  const plantId = plants[(h >> 8) % plants.length];
  const lampId = lamps[(h >> 10) % lamps.length];
  const windowId = windows[(h >> 12) % windows.length];
  const wallA = wallAccents[(h >> 14) % wallAccents.length];
  const wallB = wallAccents[((h >> 16) + 3) % wallAccents.length];
  const bedOnRight = (h & 1) === 1;

  const bowlFood = sp.category === 'cats' ? 'furn_pink_heart_bowl' : sp.category === 'aquatic' ? 'furn_fish_dish' : 'furn_blue_food_bowl';
  const bowlWater = sp.category === 'rabbits' ? 'furn_flower_fountain' : 'furn_blue_water_bowl';

  const items: BlueprintPlacement[] = [
    { itemId: windowId, gridX: 6, gridY: 1 },
    { itemId: wallA, gridX: 2, gridY: 1 },
    { itemId: wallB, gridX: 11, gridY: 1 },
    { itemId: 'furn_plant_hanging', gridX: 9, gridY: 0 },
    { itemId: rugId, gridX: 6, gridY: 4 },
    // Place main bed and table on opposite wings depending on species hash for visual variety
    { itemId: bedId, gridX: bedOnRight ? 11 : 1, gridY: 2, flipped: bedOnRight },
    { itemId: tableId, gridX: bedOnRight ? 1 : 10, gridY: 1 },
    { itemId: toyId, gridX: bedOnRight ? 5 : 7, gridY: 2 },
    { itemId: lampId, gridX: bedOnRight ? 14 : 4, gridY: 1 },
    { itemId: plantId, gridX: bedOnRight ? 0 : 14, gridY: 3 },
    { itemId: bowlFood, gridX: 3, gridY: 5 },
    { itemId: bowlWater, gridX: 4, gridY: 5 },
    { itemId: 'furn_treasure_chest', gridX: bedOnRight ? 12 : 1, gridY: 5 }
  ];

  // Add signature species trinket if space allows
  if (sp.category === 'dogs') items.push({ itemId: 'furn_bone_toy', gridX: 9, gridY: 5 });
  else if (sp.category === 'cats') items.push({ itemId: 'furn_plush_fish_toy', gridX: 9, gridY: 5 });
  else if (sp.category === 'rabbits') items.push({ itemId: 'furn_carrot_toy', gridX: 9, gridY: 5 });
  else if (sp.category === 'birds') items.push({ itemId: 'furn_rubber_duck_toy', gridX: 9, gridY: 5 });

  return {
    themeId,
    roomName: {
      zh: `${sp.name.zh}的${THEME_MAP[themeId]?.name.zh || '专属小屋'}`,
      en: `${sp.name.en}'s ${THEME_MAP[themeId]?.name.en || 'Cozy Room'}`
    },
    items
  };
}

export function getRoomBlueprintForSpecies(speciesId: string): SpeciesRoomBlueprint {
  return SIGNATURE_BLUEPRINTS[speciesId] || generateScalableRoomBlueprint(speciesId);
}

export function createUniqueRoomForSpecies(speciesId: string, petUid: string, petNickname?: string): PetRoomState {
  const bp = getRoomBlueprintForSpecies(speciesId);
  const layout = buildSafeLayout(`rm_${speciesId}`, bp.items);
  const sp = PET_SPECIES_MAP[speciesId];
  const displayName = petNickname || sp?.name.zh;
  const displayNameEn = petNickname || sp?.name.en;
  const themeName = THEME_MAP[bp.themeId]?.name;

  const roomName =
    petNickname && themeName
      ? { zh: `${displayName}的${themeName.zh}`, en: `${displayNameEn}'s ${themeName.en}` }
      : bp.roomName;

  return {
    petUid,
    speciesId,
    roomName,
    themeId: bp.themeId,
    wallpaperThemeId: bp.themeId,
    floorThemeId: bp.themeId,
    lightingPreset: 'auto',
    layout,
    savedLayouts: [
      {
        name: bp.roomName.en,
        themeId: bp.themeId,
        wallpaperThemeId: bp.themeId,
        floorThemeId: bp.themeId,
        layout
      }
    ]
  };
}

export function getRoomBgmMotif(room: PetRoomState | undefined): RoomBgmMotif {
  if (!room) return 'cozy';
  const theme: RoomTheme | undefined = THEME_MAP[room.themeId];
  return theme?.bgmMotif || 'cozy';
}
