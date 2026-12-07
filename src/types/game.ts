export type Language = 'zh' | 'en';

export type PetCategory =
  | 'dogs'
  | 'cats'
  | 'rabbits'
  | 'bears'
  | 'birds'
  | 'fantasy'
  | 'aquatic';

export type PetRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export type PetPersonality =
  | 'playful'
  | 'sleepy'
  | 'curious'
  | 'shy'
  | 'energetic'
  | 'gentle';

export type GrowthStage = 'baby' | 'teen' | 'adult';

export type PetAnimState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'eat'
  | 'drink'
  | 'sleep'
  | 'happy'
  | 'sad'
  | 'play'
  | 'bath'
  | 'sit'
  | 'surprise'
  | 'interact'
  | 'grow';

export interface PetPalette {
  primary: string;
  secondary: string;
  accent: string;
  belly: string;
  earInner: string;
  outline: string;
  eye: string;
  cheek: string;
}

export interface PetSpecies {
  id: string;
  category: PetCategory;
  name: { zh: string; en: string };
  breed: { zh: string; en: string };
  description: { zh: string; en: string };
  personality: PetPersonality;
  rarity: PetRarity;
  adoptPrice: number;
  favoriteFoods: string[];
  favoriteToys: string[];
  palette: PetPalette;
  bodyStyle:
    | 'cat_lop'
    | 'cat_pointed'
    | 'cat_fluffy'
    | 'dog_floppy'
    | 'dog_pointed'
    | 'dog_corgi'
    | 'rabbit_upright'
    | 'rabbit_lop'
    | 'bear_round'
    | 'bear_panda'
    | 'bird_round'
    | 'bird_crest'
    | 'fantasy_dragon'
    | 'fantasy_slime'
    | 'fantasy_fox'
    | 'fantasy_unicorn'
    | 'aquatic_axolotl'
    | 'aquatic_otter'
    | 'aquatic_penguin'
    | 'aquatic_seal'
    | 'rodent_hamster';
  quotes: { zh: string[]; en: string[] };
}

export interface PetNeeds {
  hunger: number;      // 0..100
  happiness: number;   // 0..100
  cleanliness: number; // 0..100
  energy: number;      // 0..100
  health: number;      // 0..100
  friendship: number;  // 0..100
}

export type ClothingCategory =
  | 'hat'
  | 'clothes'
  | 'glasses'
  | 'shoes'
  | 'accessory'
  | 'costume';

export interface EquippedFashion {
  hat?: string;
  clothes?: string;
  glasses?: string;
  shoes?: string;
  accessory?: string;
  costume?: string;
}

export interface OwnedPet {
  uid: string;
  speciesId: string;
  nickname: string;
  gender: '♀' | '♂';
  stage: GrowthStage;
  growthExp: number;
  needs: PetNeeds;
  equipped: EquippedFashion;
  adoptedAt: number;
  totalInteractions: number;
  favoriteMemoryCount: number;
}

export type FoodCategory = 'meal' | 'snack' | 'drink' | 'healthy' | 'gourmet' | 'special';

export interface FoodItem {
  id: string;
  category: FoodCategory;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  price: number;
  rarity: PetRarity;
  effects: {
    hunger: number;
    happiness: number;
    energy: number;
    health: number;
    friendship: number;
    exp: number;
  };
  colors: [string, string, string];
  shape: 'bowl' | 'fish' | 'cake' | 'fruit' | 'drink' | 'meat' | 'cookie' | 'soup' | 'bento' | 'icecream';
}

export interface ClothingItem {
  id: string;
  category: ClothingCategory;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  price: number;
  rarity: PetRarity;
  colors: [string, string, string];
  styleTag: string;
}

export type FurnitureCategory =
  | 'bed'
  | 'bowl'
  | 'toy'
  | 'seating'
  | 'table'
  | 'plant'
  | 'wall'
  | 'window'
  | 'lighting'
  | 'rug'
  | 'decor';

export interface FurnitureItem {
  id: string;
  category: FurnitureCategory;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  price: number;
  rarity: PetRarity;
  width: number;  // grid cells (1..4)
  height: number; // grid cells (1..3)
  placement: 'floor' | 'wall' | 'rug';
  rotatable: boolean;
  interactAction?: 'sleep' | 'eat' | 'drink' | 'play' | 'sit' | 'light';
  colors: [string, string, string];
  shape: string;
  eventId?: string;
}

export type RoomBackdropStyle =
  | 'classic'
  | 'wood_corgi'
  | 'pastel_kitty'
  | 'garden_bunny'
  | 'cabin_bear'
  | 'pool_duck'
  | 'underwater_axolotl'
  | 'bamboo_panda'
  | 'burrow_hamster'
  | 'ice_penguin'
  | 'starlight'
  | 'sakura';

export type RoomAmbientEffect =
  | 'none'
  | 'sparkles'
  | 'petals'
  | 'bubbles'
  | 'snow'
  | 'leaves'
  | 'fireflies';

export type RoomBgmMotif =
  | 'cozy'
  | 'woodland'
  | 'garden'
  | 'aqua'
  | 'bamboo'
  | 'snow'
  | 'starlight'
  | 'playful';

export type RoomLightingPreset = 'auto' | 'warm' | 'bright' | 'dreamy';

export interface RoomTheme {
  id: string;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  price: number;
  wallTop: string;
  wallBottom: string;
  trim: string;
  floorA: string;
  floorB: string;
  windowSkyDay: string;
  windowSkyNight: string;
  ambientTint: string;
  backdropStyle?: RoomBackdropStyle;
  ambientEffect?: RoomAmbientEffect;
  bgmMotif?: RoomBgmMotif;
  eventId?: string;
}

export interface PlacedFurniture {
  uid: string;
  itemId: string;
  gridX: number; // 0..15
  gridY: number; // 0..7 for floor, 0..3 for wall
  flipped: boolean;
}

export interface PetRoomState {
  petUid: string;
  speciesId: string;
  roomName: { zh: string; en: string };
  themeId: string;
  wallpaperThemeId?: string;
  floorThemeId?: string;
  lightingPreset: RoomLightingPreset;
  layout: PlacedFurniture[];
  savedLayouts: { name: string; themeId: string; wallpaperThemeId?: string; floorThemeId?: string; layout: PlacedFurniture[] }[];
}

export type QuestCategory =
  | 'daily'
  | 'weekly'
  | 'growth'
  | 'collection'
  | 'furniture'
  | 'minigame'
  | 'hidden';

export type QuestMetric =
  | 'feed_count'
  | 'play_count'
  | 'bath_count'
  | 'brush_count'
  | 'sleep_count'
  | 'pet_click_count'
  | 'minigame_played'
  | 'minigame_wins'
  | 'coins_earned'
  | 'shop_buys'
  | 'furniture_placed'
  | 'fashion_equipped'
  | 'pets_owned'
  | 'foods_discovered'
  | 'furniture_discovered'
  | 'fashion_discovered'
  | 'pet_stage_teen'
  | 'pet_stage_adult'
  | 'friendship_80'
  | 'friendship_100'
  | 'photo_taken'
  | 'event_participated'
  | 'room_themes_owned';

export interface QuestDef {
  id: string;
  category: QuestCategory;
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  metric: QuestMetric;
  target: number;
  rewardCoins: number;
  rewardTokens: number;
  rewardExp: number;
  icon: string;
  eventId?: string;
}

export interface AchievementDef {
  id: string;
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  metric: QuestMetric;
  target: number;
  rewardCoins: number;
  rewardTokens: number;
  badgeColor: string;
  icon: string;
}

export interface EventDef {
  id: string;
  name: { zh: string; en: string };
  season: { zh: string; en: string };
  description: { zh: string; en: string };
  themeId: string;
  bannerColor: string;
  accentColor: string;
  collectibles: { id: string; name: { zh: string; en: string }; price: number; colors: [string, string, string] }[];
}

export interface MemoryEntry {
  id: string;
  title: { zh: string; en: string };
  caption: { zh: string; en: string };
  petUid: string;
  petName: string;
  timestamp: number;
  type: 'adoption' | 'growth' | 'milestone' | 'photo' | 'event';
  imageDataUrl?: string;
}

export type MiniGameId =
  | 'food_catch'
  | 'ball_catch'
  | 'memory_match'
  | 'jump_challenge'
  | 'fishing'
  | 'garden_match'
  | 'pet_racing'
  | 'rhythm_tap';

export type ActiveModal =
  | null
  | 'feed'
  | 'play'
  | 'clean'
  | 'fashion'
  | 'decorate'
  | 'inventory'
  | 'shop'
  | 'more'
  | 'pets'
  | 'quests'
  | 'achievements'
  | 'events'
  | 'arcade'
  | 'collection'
  | 'memories'
  | 'growth'
  | 'photo'
  | 'language'
  | 'saveload'
  | 'settings';

export type PetMood = 'super_happy' | 'happy' | 'sleepy' | 'hungry' | 'dirty' | 'sad';

export interface SaveSlotMeta {
  slotId: string;
  savedAt: number;
  playerName: string;
  playerLevel: number;
  petName: string;
  petSpeciesId: string;
  coins: number;
}

export interface RewardToastData {
  title: string;
  subtitle?: string;
  coins?: number;
  gems?: number;
  exp?: number;
  icon?: string;
}

export interface PlayerSettings {
  language: Language;
  masterVolume: number; // 0..1
  bgmVolume: number;    // 0..1
  sfxVolume: number;    // 0..1
  muted: boolean;
  reducedAnimations: boolean;
  showParticles: boolean;
  timeMode: 'auto' | 'day' | 'night';
}

export interface PlayerStats {
  feed_count: number;
  play_count: number;
  bath_count: number;
  brush_count: number;
  sleep_count: number;
  pet_click_count: number;
  minigame_played: number;
  minigame_wins: number;
  coins_earned: number;
  shop_buys: number;
  furniture_placed: number;
  fashion_equipped: number;
  photo_taken: number;
  event_participated: number;
  daily_feed_count: number;
  daily_play_count: number;
  daily_bath_count: number;
  daily_minigame_played: number;
  daily_pet_click_count: number;
  daily_shop_buys: number;
  weekly_minigame_played: number;
  weekly_feed_count: number;
  weekly_coins_earned: number;
}

export interface SaveData {
  version: number;
  playerName: string;
  playerLevel: number;
  playerExp: number;
  coins: number;
  eventTokens: number;
  activePetUid: string;
  pets: OwnedPet[];
  foodInventory: Record<string, number>;
  fashionInventory: string[];
  furnitureInventory: Record<string, number>;
  toyInventory: string[];
  collectiblesInventory: string[];
  ownedThemes: string[];
  activeThemeId: string;
  roomLayout: PlacedFurniture[];
  savedLayouts: { name: string; themeId: string; wallpaperThemeId?: string; floorThemeId?: string; layout: PlacedFurniture[] }[];
  roomByPetUid: Record<string, PetRoomState>;
  discoveredPets: string[];
  discoveredFoods: string[];
  discoveredFurniture: string[];
  discoveredFashion: string[];
  discoveredToys: string[];
  claimedQuests: string[];
  claimedDailyDate: string; // YYYY-MM-DD
  claimedWeeklyKey: string; // YYYY-Www
  unlockedAchievements: string[];
  claimedAchievements: string[];
  claimedCollectionMilestones: string[];
  activeEventId: string | null;
  highScores: Record<MiniGameId, number>;
  memories: MemoryEntry[];
  stats: PlayerStats;
  settings: PlayerSettings;
  lastSavedAt: number;
}
