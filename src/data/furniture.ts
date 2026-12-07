import { FurnitureCategory, FurnitureItem, PetRarity, RoomTheme } from '../types/game';

export const ROOM_THEMES: RoomTheme[] = [
  {
    id: 'theme_lavender_cozy',
    name: { zh: '星夜薰衣草卧室', en: 'Lavender Starlight Room' },
    description: { zh: '温暖木地板与紫罗兰壁纸交织的梦幻宠物卧室。', en: 'Cozy wooden planks paired with lavender-indigo starry walls.' },
    price: 0,
    wallTop: '#71539c',
    wallBottom: '#a688cf',
    trim: '#52346e',
    floorA: '#c98a5b',
    floorB: '#b57447',
    windowSkyDay: '#8ad4ff',
    windowSkyNight: '#1d2252',
    ambientTint: 'rgba(255, 218, 150, 0.14)'
  },
  {
    id: 'theme_meadow_cottage',
    name: { zh: '阳光青草小屋', en: 'Sunny Meadow Cottage' },
    description: { zh: '散发着柠檬草与木香的田园风温馨小屋。', en: 'Bright botanical wallpaper with honey-oak floorboards.' },
    price: 600,
    wallTop: '#7cb573',
    wallBottom: '#d9efc2',
    trim: '#5e7d4f',
    floorA: '#dfb076',
    floorB: '#ca985d',
    windowSkyDay: '#7ce0ff',
    windowSkyNight: '#233b59',
    ambientTint: 'rgba(255, 240, 180, 0.14)'
  },
  {
    id: 'theme_sakura_tea',
    name: { zh: '樱花茶室', en: 'Sakura Tea Room' },
    description: { zh: '粉色樱花壁纸配榻榻米草席，春日限定温柔感。', en: 'Pastel sakura walls and woven tatami mats.', },
    price: 900,
    wallTop: '#d6789c',
    wallBottom: '#ffe3ee',
    trim: '#8a4864',
    floorA: '#c8d48c',
    floorB: '#b2bf78',
    windowSkyDay: '#a8e3ff',
    windowSkyNight: '#2d234d',
    ambientTint: 'rgba(255, 195, 220, 0.14)',
    eventId: 'event_spring'
  },
  {
    id: 'theme_starlight_obs',
    name: { zh: '天文星象阁楼', en: 'Starlight Observatory' },
    description: { zh: '深邃星空穹顶与金色黄铜装饰的梦幻阁楼。', en: 'Deep indigo celestial loft accented with brass trim.' },
    price: 1100,
    wallTop: '#2a2254',
    wallBottom: '#4b3f82',
    trim: '#241a40',
    floorA: '#6b537d',
    floorB: '#574169',
    windowSkyDay: '#5280d4',
    windowSkyNight: '#121336',
    ambientTint: 'rgba(170, 150, 255, 0.16)'
  },
  {
    id: 'theme_beach_bungalow',
    name: { zh: '海风贝壳木屋', en: 'Beachside Bungalow' },
    description: { zh: '清爽白蓝条纹墙与白沙滩质感木地板。', en: 'Breezy aqua walls with sun-bleached driftwood planks.' },
    price: 850,
    wallTop: '#4da8d9',
    wallBottom: '#d9f6ff',
    trim: '#32729c',
    floorA: '#ebd4ab',
    floorB: '#d9be92',
    windowSkyDay: '#66d6ff',
    windowSkyNight: '#173659',
    ambientTint: 'rgba(160, 235, 255, 0.12)',
    eventId: 'event_summer'
  },
  {
    id: 'theme_halloween_manor',
    name: { zh: '南瓜糖果古堡', en: 'Halloween Candy Manor' },
    description: { zh: '奇幻紫橙条纹墙配南瓜灯火，俏皮不吓人！', en: 'Playful plum-and-pumpkin manor glowing with festive lanterns.' },
    price: 950,
    wallTop: '#3e2359',
    wallBottom: '#6a3d8c',
    trim: '#29153d',
    floorA: '#7a4f45',
    floorB: '#633c34',
    windowSkyDay: '#8c69b5',
    windowSkyNight: '#1a0f2e',
    ambientTint: 'rgba(255, 160, 70, 0.16)',
    eventId: 'event_halloween'
  },
  {
    id: 'theme_winter_wonder',
    name: { zh: '雪夜圣诞壁炉房', en: 'Winter Wonderland' },
    description: { zh: '冬青花环、暖炉红与厚实松木地板的圣诞客厅。', en: 'Festive pine-and-crimson holiday parlor with snowy windows.' },
    price: 950,
    wallTop: '#2f6354',
    wallBottom: '#b84252',
    trim: '#3a221d',
    floorA: '#a66d46',
    floorB: '#8c5734',
    windowSkyDay: '#b3e4ff',
    windowSkyNight: '#16284a',
    ambientTint: 'rgba(255, 220, 140, 0.18)',
    eventId: 'event_christmas'
  },
  {
    id: 'theme_lunar_lantern',
    name: { zh: '锦绣花灯厅', en: 'Lunar Lantern Hall' },
    description: { zh: '红金祥云装饰配红木雕花地板，喜庆团圆。', en: 'Warm crimson-and-gold festival hall celebrating Lunar New Year.' },
    price: 1000,
    wallTop: '#9c2638',
    wallBottom: '#f2c179',
    trim: '#5c1824',
    floorA: '#944e39',
    floorB: '#7d3e2c',
    windowSkyDay: '#ffab85',
    windowSkyNight: '#2b132e',
    ambientTint: 'rgba(255, 195, 100, 0.16)',
    eventId: 'event_lunar'
  },
  {
    id: 'theme_coral_suite',
    name: { zh: '深海珊瑚套房', en: 'Underwater Coral Suite' },
    description: { zh: '仿佛置身于发光水母与珍珠贝壳间的海蓝宫殿。', en: 'Luminous aqua suite framed by glowing corals and pearls.' },
    price: 1200,
    wallTop: '#26799c',
    wallBottom: '#8ce3eb',
    trim: '#1d4f6b',
    floorA: '#8ac7d4',
    floorB: '#73b3c2',
    windowSkyDay: '#49d6e8',
    windowSkyNight: '#0e364f',
    ambientTint: 'rgba(130, 245, 255, 0.15)'
  },
  {
    id: 'theme_retro_arcade',
    name: { zh: '像素电玩阁', en: 'Retro Arcade Loft' },
    description: { zh: '紫蓝霓虹方格墙与趣味彩色地砖的游戏室。', en: 'Playful pixel-grid walls and vibrant arcade loft flooring.' },
    price: 1150,
    wallTop: '#362766',
    wallBottom: '#5a4499',
    trim: '#231747',
    floorA: '#4e4178',
    floorB: '#3e3263',
    windowSkyDay: '#7aa6ff',
    windowSkyNight: '#161133',
    ambientTint: 'rgba(120, 220, 255, 0.14)',
    backdropStyle: 'starlight',
    ambientEffect: 'sparkles',
    bgmMotif: 'playful'
  },
  // === 9 SIGNATURE PET ROOM THEMES ===
  {
    id: 'theme_corgi_wood',
    name: { zh: '柯基暖木犬舍屋', en: 'Corgi Warm Wood House' },
    description: { zh: '原木板壁与温暖木地板搭配奖章与蓝爪沙发的柯基专属卧室。', en: 'Warm timber bedroom with blue paw sofa, ribbons, and sunny oak planks.' },
    price: 550,
    wallTop: '#d99e66',
    wallBottom: '#f2cc99',
    trim: '#8c522b',
    floorA: '#c9884d',
    floorB: '#b5743c',
    windowSkyDay: '#8ce0ff',
    windowSkyNight: '#232c5c',
    ambientTint: 'rgba(255, 220, 150, 0.13)',
    backdropStyle: 'wood_corgi',
    ambientEffect: 'sparkles',
    bgmMotif: 'woodland'
  },
  {
    id: 'theme_kitty_pastel',
    name: { zh: '粉梦猫咪甜心屋', en: 'Pastel Kitty Paradise' },
    description: { zh: '粉紫糖果条纹壁纸配猫咪肖像与猫爬架的柔粉喵星人卧室。', en: 'Pastel pink kitty room with cat climbing tower and sweet portraits.' },
    price: 550,
    wallTop: '#f29bc1',
    wallBottom: '#ffe3f0',
    trim: '#a8527b',
    floorA: '#e8b694',
    floorB: '#d9a17e',
    windowSkyDay: '#99e2ff',
    windowSkyNight: '#2e2259',
    ambientTint: 'rgba(255, 185, 220, 0.14)',
    backdropStyle: 'pastel_kitty',
    ambientEffect: 'sparkles',
    bgmMotif: 'cozy'
  },
  {
    id: 'theme_bunny_garden',
    name: { zh: '奇幻胡萝卜花园屋', en: 'Bunny Magical Garden' },
    description: { zh: '青青草地、原木栅栏与藤蔓花窗环绕的兔兔魔法花园屋。', en: 'Meadow grass floor, picket fence, and sunlit flower-vine garden room.' },
    price: 620,
    wallTop: '#9be082',
    wallBottom: '#d9f5be',
    trim: '#629c4c',
    floorA: '#78cf63',
    floorB: '#66bd52',
    windowSkyDay: '#7ce3ff',
    windowSkyNight: '#1d365c',
    ambientTint: 'rgba(195, 255, 180, 0.12)',
    backdropStyle: 'garden_bunny',
    ambientEffect: 'petals',
    bgmMotif: 'garden'
  },
  {
    id: 'theme_bear_cabin',
    name: { zh: '蜂蜜原木小熊屋', en: 'Bear Honey Log Cabin' },
    description: { zh: '原木树屋壁板配甜蜜蜂蜜罐与帐篷的暖融融小熊树屋。', en: 'Cozy log-cabin room glowing with golden honey jars and teddy shelves.' },
    price: 620,
    wallTop: '#b07243',
    wallBottom: '#d99e6a',
    trim: '#6e3d1d',
    floorA: '#a86739',
    floorB: '#94552b',
    windowSkyDay: '#94dbff',
    windowSkyNight: '#1e2647',
    ambientTint: 'rgba(255, 200, 120, 0.16)',
    backdropStyle: 'cabin_bear',
    ambientEffect: 'fireflies',
    bgmMotif: 'woodland'
  },
  {
    id: 'theme_duck_splash',
    name: { zh: '蔚蓝泡泡戏水屋', en: 'Ducky Blue Splash Room' },
    description: { zh: '清爽天蓝瓷砖墙面配迷你戏水池与泡泡浴缸的小鸭浴室卧室。', en: 'Sky-blue tiled splash room with bubble tub and mini pool.' },
    price: 620,
    wallTop: '#6ec4f2',
    wallBottom: '#c9f0ff',
    trim: '#3a84b8',
    floorA: '#8cd9f7',
    floorB: '#73c7eb',
    windowSkyDay: '#8ae8ff',
    windowSkyNight: '#173861',
    ambientTint: 'rgba(150, 235, 255, 0.13)',
    backdropStyle: 'pool_duck',
    ambientEffect: 'bubbles',
    bgmMotif: 'playful'
  },
  {
    id: 'theme_axolotl_aqua',
    name: { zh: '梦幻深海珊瑚寝宫', en: 'Axolotl Deep Aquarium' },
    description: { zh: '发光水母灯、珍珠贝壳床与海草珊瑚环绕的神奇海底卧室。', en: 'Luminous underwater aquarium room with glowing jellyfish and pearl shell.' },
    price: 780,
    wallTop: '#1d588f',
    wallBottom: '#2d82ab',
    trim: '#183e66',
    floorA: '#54a6c2',
    floorB: '#4492ad',
    windowSkyDay: '#3bc4e0',
    windowSkyNight: '#0c2747',
    ambientTint: 'rgba(100, 225, 255, 0.15)',
    backdropStyle: 'underwater_axolotl',
    ambientEffect: 'bubbles',
    bgmMotif: 'aqua'
  },
  {
    id: 'theme_panda_bamboo',
    name: { zh: '翠竹雅韵熊猫居', en: 'Panda Bamboo Sanctuary' },
    description: { zh: '翠绿竹林窗景配古风书画卷轴与榻榻米草席的宁静熊猫卧室。', en: 'Tranquil bamboo forest bedroom with calligraphy scroll and tatami mat.' },
    price: 760,
    wallTop: '#7cb56b',
    wallBottom: '#e8e0c5',
    trim: '#547342',
    floorA: '#c2cf7c',
    floorB: '#aebc68',
    windowSkyDay: '#99ebff',
    windowSkyNight: '#1d3647',
    ambientTint: 'rgba(200, 245, 180, 0.12)',
    backdropStyle: 'bamboo_panda',
    ambientEffect: 'leaves',
    bgmMotif: 'bamboo'
  },
  {
    id: 'theme_hamster_burrow',
    name: { zh: '松果跑轮仓鼠窝', en: 'Hamster Nut Burrow Room' },
    description: { zh: '金黄木屑地板配大跑轮与空中透明攀爬管道的仓鼠快乐小窝。', en: 'Cozy golden-bedding hamster room with exercise wheel and climbing tubes.' },
    price: 580,
    wallTop: '#cfa06b',
    wallBottom: '#f7ddb4',
    trim: '#8f5a2c',
    floorA: '#f2ca83',
    floorB: '#e3b668',
    windowSkyDay: '#8be0ff',
    windowSkyNight: '#242954',
    ambientTint: 'rgba(255, 225, 145, 0.14)',
    backdropStyle: 'burrow_hamster',
    ambientEffect: 'sparkles',
    bgmMotif: 'playful'
  },
  {
    id: 'theme_penguin_ice',
    name: { zh: '冰雪水晶企鹅宫殿', en: 'Penguin Snowy Ice Palace' },
    description: { zh: '冰砖墙壁垂着晶莹冰棱，配雪屋床与冰滑梯的童话冰雪宫殿。', en: 'Sparkling ice-brick palace with igloo bed, ice slide, and falling snow.' },
    price: 780,
    wallTop: '#78b8eb',
    wallBottom: '#cfeaff',
    trim: '#467db5',
    floorA: '#a6dcff',
    floorB: '#8cc9f5',
    windowSkyDay: '#b8eeff',
    windowSkyNight: '#142a59',
    ambientTint: 'rgba(180, 235, 255, 0.15)',
    backdropStyle: 'ice_penguin',
    ambientEffect: 'snow',
    bgmMotif: 'snow'
  }
];

interface FurnSeed {
  id: string;
  cat: FurnitureCategory;
  zh: string;
  en: string;
  descZh: string;
  descEn: string;
  price: number;
  rarity: PetRarity;
  w: number;
  h: number;
  place: 'floor' | 'wall' | 'rug';
  rot: boolean;
  act?: 'sleep' | 'eat' | 'drink' | 'play' | 'sit' | 'light';
  colors: [string, string, string];
  shape: string;
  eventId?: string;
}

const SEEDS: FurnSeed[] = [
  // === BEDS (12) ===
  { id: 'furn_paw_bed', cat: 'bed', zh: '蓝爪印大床', en: 'Blue Paw Bed', descZh: '铺着柔软蓝底爪印被子的暖心大床。', descEn: 'Plush wooden bed with paw-print lavender-blue quilt.', price: 320, rarity: 'common', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#5b85e0', '#8faef2', '#9e623d'], shape: 'bed' },
  { id: 'furn_cat_cushion', cat: 'bed', zh: '猫耳软绵窝', en: 'Kitty Ear Cushion', descZh: '奶油色猫耳形状的蓬松小宠物窝。', descEn: 'Creamy plush pet bed shaped like cute cat ears.', price: 180, rarity: 'common', w: 2, h: 1, place: 'floor', rot: false, act: 'sleep', colors: ['#f5cfa0', '#d99e62', '#fff7e8'], shape: 'cushion' },
  { id: 'furn_cloud_bed', cat: 'bed', zh: '云朵梦幻床', en: 'Fluffy Cloud Bed', descZh: '像睡在棉花云里一样轻柔的白云床。', descEn: 'Soft cloud-shaped bed drifting with sweet dreams.', price: 480, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#ffffff', '#cce6ff', '#ffd86b'], shape: 'bed' },
  { id: 'furn_berry_basket', cat: 'bed', zh: '草莓藤编篮', en: 'Berry Woven Basket', descZh: '铺着粉格布的圆滚滚藤编睡篮。', descEn: 'Wicker basket lined with strawberry gingham fabric.', price: 240, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'sleep', colors: ['#d18b4d', '#ff7aa8', '#ffffff'], shape: 'cushion' },
  { id: 'furn_royal_canopy', cat: 'bed', zh: '紫绒皇室床', en: 'Royal Velvet Bed', descZh: '带着金色流苏的尊贵紫色软床。', descEn: 'Velvet plum bed with gleaming gold trim.', price: 680, rarity: 'epic', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#7d4eb5', '#ffd84d', '#ffffff'], shape: 'bed' },
  { id: 'furn_pumpkin_bed', cat: 'bed', zh: '南瓜软窝', en: 'Cozy Pumpkin Bed', descZh: '万圣节限定，挖空的大南瓜柔软睡窝！', descEn: 'Plush carved pumpkin bed lined with velvet.', price: 360, rarity: 'rare', w: 2, h: 1, place: 'floor', rot: false, act: 'sleep', colors: ['#ff8833', '#59a845', '#ffd86b'], shape: 'cushion', eventId: 'event_halloween' },
  { id: 'furn_shell_bed', cat: 'bed', zh: '珍珠贝壳床', en: 'Pearl Shell Bed', descZh: '粉蓝渐变的大贝壳，里面有一颗软垫珍珠。', descEn: 'Open seashell bed cradling a plush pearl pillow.', price: 520, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'sleep', colors: ['#9ee8f5', '#ffb8d9', '#ffffff'], shape: 'cushion' },
  { id: 'furn_sakura_futon', cat: 'bed', zh: '樱花暖桌垫', en: 'Sakura Futon', descZh: '印满樱花瓣的日式软绵睡垫。', descEn: 'Traditional folded cotton futon with sakura petals.', price: 340, rarity: 'uncommon', w: 2, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#ffa6c9', '#ffffff', '#75b568'], shape: 'bed', eventId: 'event_spring' },
  { id: 'furn_santa_sleigh', cat: 'bed', zh: '圣诞雪橇窝', en: 'Festive Sleigh Bed', descZh: '铺满羊毛毯的红色雪橇造型睡床！', descEn: 'Cozy red sleigh pet bed packed with fleece.', price: 550, rarity: 'epic', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#e03c52', '#ffd44d', '#ffffff'], shape: 'bed', eventId: 'event_christmas' },
  { id: 'furn_toast_cushion', cat: 'bed', zh: '巨型吐司坐垫', en: 'Giant Toast Bed', descZh: '让人忍不住想咬一口的面包片床垫！', descEn: 'Oversized sliced toast cushion with butter pillow.', price: 290, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'sleep', colors: ['#f2c27b', '#b56e32', '#ffe866'], shape: 'cushion' },
  { id: 'furn_moon_cradle', cat: 'bed', zh: '弯月摇篮床', en: 'Crescent Moon Bed', descZh: '星辰闪烁的弯弯月亮造型小床。', descEn: 'Dreamy crescent moon cradle dusted in stars.', price: 620, rarity: 'epic', w: 2, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#ffe066', '#694ea8', '#ffffff'], shape: 'bed' },
  { id: 'furn_leaf_hammock', cat: 'bed', zh: '绿叶小吊床', en: 'Leafy Hammock', descZh: '木架撑起的森林系清新帆布吊床。', descEn: 'Breezy botanical hammock between oak posts.', price: 300, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: true, act: 'sleep', colors: ['#78cc66', '#9e623d', '#edfbe2'], shape: 'cushion' },

  // === BOWLS (8) ===
  { id: 'furn_blue_food_bowl', cat: 'bowl', zh: '蓝爪印食盆', en: 'Blue Paw Food Bowl', descZh: '装满香喷喷宠物粮的陶瓷食盆。', descEn: 'Classic ceramic food bowl stamped with a white paw.', price: 90, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#4a7ee0', '#ffffff', '#d48248'], shape: 'food_bowl' },
  { id: 'furn_blue_water_bowl', cat: 'bowl', zh: '清泉水盆', en: 'Fresh Water Bowl', descZh: '永远保持清澈甘甜的饮水小碗。', descEn: 'Cool porcelain water dish sparkling with fresh water.', price: 90, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'drink', colors: ['#52b5f2', '#ffffff', '#b8ecff'], shape: 'water_bowl' },
  { id: 'furn_pink_heart_bowl', cat: 'bowl', zh: '甜心食碗', en: 'Heart Pink Bowl', descZh: '印着桃红色小心心的瓷碗。', descEn: 'Rosy ceramic dish decorated with tiny pixel hearts.', price: 140, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#ff7da8', '#ffffff', '#f5a962'], shape: 'food_bowl' },
  { id: 'furn_flower_fountain', cat: 'bowl', zh: '花朵自动饮水机', en: 'Daisy Water Fountain', descZh: '咕嘟咕嘟冒着活水的小雏菊饮水机！', descEn: 'Bubbling daisy fountain that keeps pets hydrated.', price: 280, rarity: 'rare', w: 1, h: 1, place: 'floor', rot: false, act: 'drink', colors: ['#ffffff', '#ffd84d', '#6ad4ff'], shape: 'water_bowl' },
  { id: 'furn_fish_dish', cat: 'bowl', zh: '小鱼瓷盘', en: 'Fish Platter Bowl', descZh: '做成蓝鱼形状的趣味餐盘。', descEn: 'Fish-shaped stoneware feeding dish.', price: 160, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#62a8e8', '#ffe49e', '#ffffff'], shape: 'food_bowl' },
  { id: 'furn_gold_royal_bowl', cat: 'bowl', zh: '皇室金碗', en: 'Royal Gold Bowl', descZh: '尊贵闪亮的金色食盆。', descEn: 'Gleaming gold-plated dining bowl.', price: 420, rarity: 'epic', w: 1, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#ffd84d', '#b87718', '#fff5cf'], shape: 'food_bowl' },
  { id: 'furn_bamboo_feeder', cat: 'bowl', zh: '原木双格餐架', en: 'Bamboo Feeder Stand', descZh: '保护颈椎的木质升高双碗架。', descEn: 'Elevated natural bamboo stand for comfortable dining.', price: 220, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#d4a463', '#ffffff', '#7ec468'], shape: 'food_bowl' },
  { id: 'furn_melon_bowl', cat: 'bowl', zh: '西瓜冰水盆', en: 'Melon Drink Bowl', descZh: '夏日清爽西瓜造型小水盆。', descEn: 'Summer watermelon-themed splashy water bowl.', price: 170, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, act: 'drink', colors: ['#ff5e7e', '#69cf59', '#99e8ff'], shape: 'water_bowl', eventId: 'event_summer' },

  // === TOYS & INTERACTABLES (12) ===
  { id: 'furn_plush_fish_toy', cat: 'toy', zh: '蓝星小鱼玩偶', en: 'Plush Blue Fish', descZh: '软绵绵的猫薄荷小蓝鱼，滚来滚去超好玩！', descEn: 'Soft blue catnip fish toy ready for pouncing.', price: 110, rarity: 'common', w: 1, h: 1, place: 'floor', rot: true, act: 'play', colors: ['#4a90e2', '#9cd4ff', '#ffffff'], shape: 'toy_fish' },
  { id: 'furn_yarn_basket', cat: 'toy', zh: '红毛线球筐', en: 'Yarn Ball Basket', descZh: '滚出一团亮粉色毛线球的玩耍筐。', descEn: 'Cozy wicker basket overflowing with bouncy yarn balls.', price: 150, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#e84a7f', '#ff9ec2', '#c98852'], shape: 'toy_yarn' },
  { id: 'furn_cat_tree_tall', cat: 'toy', zh: '三层剑麻猫爬架', en: '3-Tier Cat Tree', descZh: '带抓柱和顶层瞭望台的经典豪华猫爬架！', descEn: 'Tall sisal scratching tower with a cozy top perch!', price: 560, rarity: 'rare', w: 2, h: 3, place: 'floor', rot: true, act: 'play', colors: ['#f2cfb0', '#d1a47b', '#a8764f'], shape: 'cat_tree' },
  { id: 'furn_scratch_post', cat: 'toy', zh: '仙人掌抓抓柱', en: 'Cactus Scratcher', descZh: '绿油油带着小黄花的仙人掌抓板柱。', descEn: 'Playful green cactus scratching post topped with a bloom.', price: 240, rarity: 'uncommon', w: 1, h: 2, place: 'floor', rot: false, act: 'play', colors: ['#62bd5e', '#3d8c40', '#ffd84d'], shape: 'cactus' },
  { id: 'furn_tunnel_play', cat: 'toy', zh: '彩虹布隧道', en: 'Rainbow Play Tunnel', descZh: '可以钻来钻去的趣味三色游戏隧道。', descEn: 'Crinkly pastel tunnel for zooming and hiding.', price: 280, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: true, act: 'play', colors: ['#ff85ab', '#ffe066', '#6ed4ff'], shape: 'tunnel' },
  { id: 'furn_mini_slide', cat: 'toy', zh: '马卡龙小滑梯', en: 'Pastel Mini Slide', descZh: '萌宠爬上去滑下来的室内小滑梯！', descEn: 'Cute indoor pastel slide for energetic pets.', price: 420, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: true, act: 'play', colors: ['#ffa6c9', '#8ce3ff', '#ffe880'], shape: 'slide' },
  { id: 'furn_swing_stand', cat: 'toy', zh: '木质小秋千', en: 'Indoor Bird Swing', descZh: '轻轻摇晃的木藤花环小秋千。', descEn: 'Gentle wooden swing wrapped in pastel blossoms.', price: 360, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'play', colors: ['#b87d4b', '#ff9ec4', '#6bcf63'], shape: 'swing' },
  { id: 'furn_duck_pool', cat: 'toy', zh: '泡泡戏水池', en: 'Mini Bubble Pool', descZh: '漂浮着橡皮小黄鸭的迷你充气池！', descEn: 'Cheerful splash pool with a floating rubber ducky.', price: 440, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'play', colors: ['#5cc8ff', '#ffffff', '#ffd84d'], shape: 'pool', eventId: 'event_summer' },
  { id: 'furn_music_box', cat: 'toy', zh: '发条八音盒', en: 'Wind-up Music Box', descZh: '转起小发条就会叮咚唱歌的星空音乐盒。', descEn: 'Enchanted wind-up music box playing lullabies.', price: 320, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#8e64c9', '#ffd84d', '#ffffff'], shape: 'box' },
  { id: 'furn_plush_pile', cat: 'toy', zh: '玩偶大礼包堆', en: 'Plushie Pile', descZh: '堆满小熊、小兔和星星抱枕的快乐角落。', descEn: 'Mountain of adorable stuffed animal friends.', price: 290, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#ffb8d2', '#ffe08a', '#9cd4ff'], shape: 'plush_pile' },
  { id: 'furn_arcade_cab', cat: 'toy', zh: '迷你像素街机', en: 'Mini Arcade Cabinet', descZh: '亮着复古屏幕的房间专用小街机！', descEn: 'Working pixel arcade cabinet glowing in purple and gold.', price: 650, rarity: 'epic', w: 1, h: 2, place: 'floor', rot: true, act: 'play', colors: ['#5c3d99', '#57e3ff', '#ffd84d'], shape: 'arcade' },
  { id: 'furn_piano_toy', cat: 'toy', zh: '萌宠小钢琴', en: 'Cozy Toy Piano', descZh: '踩上去会弹出清脆音符的迷你钢琴。', descEn: 'Sweet miniature upright piano for musical paws.', price: 480, rarity: 'rare', w: 2, h: 1, place: 'floor', rot: true, act: 'play', colors: ['#e85b7a', '#ffffff', '#352447'], shape: 'piano' },

  // === SEATING & TABLES & MEDIA (16) ===
  { id: 'furn_tv_console', cat: 'table', zh: '猫咪电视柜组', en: 'Kitty TV Console', descZh: '正在播放可爱猫咪动画的木质电视柜！', descEn: 'Warm wooden media stand with a cozy animated Kitty TV.', price: 540, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#a6623c', '#7ac7ff', '#ffffff'], shape: 'tv_console' },
  { id: 'furn_treasure_chest', cat: 'decor', zh: '金边藏宝箱', en: 'Golden Treasure Chest', descZh: '装着满满回忆与小零食的复古木宝箱。', descEn: 'Brass-bound wooden chest holding keepsakes and treats.', price: 320, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: true, act: 'sit', colors: ['#9e5b34', '#ffd84d', '#5c2f18'], shape: 'chest' },
  { id: 'furn_nightstand', cat: 'table', zh: '温馨床头柜', en: 'Cozy Nightstand', descZh: '带抽屉的精致实木小床头柜。', descEn: 'Compact oak bedside drawer table.', price: 160, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'sit', colors: ['#a8663d', '#734022', '#ffd870'], shape: 'table' },
  { id: 'furn_bookshelf_tall', cat: 'table', zh: '满书大书柜', en: 'Full Oak Bookshelf', descZh: '塞满彩色图鉴与故事书的高大书架。', descEn: 'Tall wooden bookcase packed with colorful storybooks.', price: 380, rarity: 'common', w: 2, h: 3, place: 'floor', rot: false, act: 'sit', colors: ['#9c5933', '#ff7088', '#68b5ff'], shape: 'bookshelf' },
  { id: 'furn_lavender_sofa', cat: 'seating', zh: '薰衣草双人沙发', en: 'Lavender Plush Sofa', descZh: '蓬松柔软的紫色布艺小沙发。', descEn: 'Plush violet fabric loveseat with golden piping.', price: 420, rarity: 'uncommon', w: 3, h: 2, place: 'floor', rot: true, act: 'sit', colors: ['#9472c9', '#bba2e8', '#ffd86b'], shape: 'sofa' },
  { id: 'furn_pink_armchair', cat: 'seating', zh: '樱花粉扶手椅', en: 'Blossom Armchair', descZh: '看书打盹最惬意的粉色绒面单人椅。', descEn: 'Velvet rose reading armchair for afternoon rests.', price: 280, rarity: 'common', w: 2, h: 1, place: 'floor', rot: true, act: 'sit', colors: ['#f28ab2', '#ffbfd8', '#9e623d'], shape: 'sofa' },
  { id: 'furn_beanbag_mint', cat: 'seating', zh: '薄荷懒人豆袋', en: 'Mint Beanbag Chair', descZh: '一坐进去就不想起来的懒人豆袋沙发！', descEn: 'Squishy pastel mint beanbag chair.', price: 210, rarity: 'common', w: 2, h: 1, place: 'floor', rot: false, act: 'sit', colors: ['#6ad9b8', '#a8f2dc', '#3d8f78'], shape: 'cushion' },
  { id: 'furn_tea_table', cat: 'table', zh: '下午茶圆桌', en: 'Tea Time Table', descZh: '摆着茶壶和小点心盘的木质茶几。', descEn: 'Low round tea table set with porcelain teapot.', price: 260, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'sit', colors: ['#b87346', '#ffffff', '#ff8fb0'], shape: 'table' },
  { id: 'furn_study_desk', cat: 'table', zh: '小画家书桌', en: 'Sketchbook Desk', descZh: '放着彩色画笔与小台灯的创作桌。', descEn: 'Tidy creative desk with crayons and sketchpad.', price: 340, rarity: 'uncommon', w: 2, h: 2, place: 'floor', rot: true, act: 'sit', colors: ['#c27c4a', '#ffe39c', '#ff7597'], shape: 'table' },
  { id: 'furn_record_player', cat: 'table', zh: '复古黑胶唱机柜', en: 'Vinyl Record Stand', descZh: '悠悠转动黑胶唱片的音乐小边柜。', descEn: 'Warm walnut stand spinning cozy lo-fi vinyl.', price: 380, rarity: 'rare', w: 1, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#9e5b34', '#332447', '#ffd452'], shape: 'bookshelf' },
  { id: 'furn_fireplace', cat: 'decor', zh: '暖心红砖壁炉', en: 'Warm Brick Fireplace', descZh: '噼啪跳动着温暖火光的梦幻壁炉！', descEn: 'Crackling brick hearth warming the entire room.', price: 720, rarity: 'epic', w: 3, h: 2, place: 'floor', rot: false, act: 'light', colors: ['#b85848', '#ff9e38', '#ffe878'], shape: 'fireplace' },
  { id: 'furn_dresser_pastel', cat: 'table', zh: '糖果色五斗柜', en: 'Pastel Vanity Chest', descZh: '收纳着各种小蝴蝶结与衣裳的梳妆柜。', descEn: 'Creamy drawer dresser neatly storing pet outfits.', price: 310, rarity: 'uncommon', w: 2, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#f5d8f0', '#b88fe6', '#ffd86b'], shape: 'bookshelf' },
  { id: 'furn_stool_mushroom', cat: 'seating', zh: '小红蘑菇凳', en: 'Toadstool Seat', descZh: '森林童话风红白波点小蘑菇凳子！', descEn: 'Fairytale polka-dot mushroom stool.', price: 170, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'sit', colors: ['#eb4b5c', '#ffffff', '#f5dec4'], shape: 'stool' },
  { id: 'furn_kotatsu', cat: 'table', zh: '冬日暖被炉', en: 'Cozy Kotatsu Table', descZh: '钻进去就幸福融化的橘子暖桌！', descEn: 'Heated winter table draped in plaid blankets.', price: 540, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#e87848', '#ffe3a8', '#ffd44d'], shape: 'table' },
  { id: 'furn_bakery_counter', cat: 'table', zh: '甜品陈列柜', en: 'Pastry Display Case', descZh: '摆满小蛋糕和马卡龙的玻璃甜品柜。', descEn: 'Mini glass display case stocked with pixel pastries.', price: 560, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#fff5eb', '#ff96b8', '#a8ebff'], shape: 'bookshelf' },
  { id: 'furn_fish_tank', cat: 'decor', zh: '发光水族箱', en: 'Glowing Aquarium', descZh: '几条迷你热带鱼悠闲游动的桌面鱼缸。', descEn: 'Bubbling glass aquarium glowing in sea-blue.', price: 490, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'sit', colors: ['#42c8f5', '#ff8c66', '#8c5a3c'], shape: 'aquarium' },

  // === RUGS (10) ===
  { id: 'furn_rug_lavender', cat: 'rug', zh: '浅紫圆编织毯', en: 'Lavender Woven Rug', descZh: '房间中央毛茸茸的淡紫色圆形地毯。', descEn: 'Soft circular woven rug in cozy pastel lavender.', price: 180, rarity: 'common', w: 4, h: 2, place: 'rug', rot: false, colors: ['#dec7f5', '#f3e8ff', '#b592de'], shape: 'rug_oval' },
  { id: 'furn_rug_heart', cat: 'rug', zh: '桃心绒地毯', en: 'Sweetheart Plush Rug', descZh: '粉嫩大爱心形状的踩上去软乎乎地毯。', descEn: 'Fluffy rose-pink rug shaped like a giant heart.', price: 240, rarity: 'uncommon', w: 3, h: 2, place: 'rug', rot: false, colors: ['#ff94ba', '#ffcce0', '#ff6b9e'], shape: 'rug_heart' },
  { id: 'furn_rug_star', cat: 'rug', zh: '金星夜空毯', en: 'Starlight Round Rug', descZh: '深紫底色织着大大金色星星的地毯。', descEn: 'Midnight plum rug woven with a glowing golden star.', price: 320, rarity: 'rare', w: 4, h: 2, place: 'rug', rot: false, colors: ['#4f3b80', '#ffd84d', '#7e66b8'], shape: 'rug_oval' },
  { id: 'furn_rug_paw', cat: 'rug', zh: '肉垫脚印毯', en: 'Kitty Paw Rug', descZh: '踩起来像大猫肉垫一样Q弹的异形毯。', descEn: 'Playful rug shaped like a big squishy paw print.', price: 260, rarity: 'uncommon', w: 3, h: 2, place: 'rug', rot: false, colors: ['#fff4e6', '#ff9eb8', '#d9c2b0'], shape: 'rug_oval' },
  { id: 'furn_rug_flower', cat: 'rug', zh: '小雏菊花毯', en: 'Daisy Meadow Rug', descZh: '像一朵盛开大雏菊的清新绿白地毯。', descEn: 'Blooming white daisy rug with sunny yellow center.', price: 250, rarity: 'uncommon', w: 3, h: 2, place: 'rug', rot: false, colors: ['#ffffff', '#ffd84d', '#7cd470'], shape: 'rug_oval' },
  { id: 'furn_rug_check', cat: 'rug', zh: '草莓野餐格毯', en: 'Picnic Gingham Rug', descZh: '粉白格子野餐垫，随时来场室内野餐！', descEn: 'Classic pink gingham picnic mat for indoor treats.', price: 200, rarity: 'common', w: 4, h: 2, place: 'rug', rot: false, colors: ['#ff9eb8', '#ffffff', '#e06b8d'], shape: 'rug_rect' },
  { id: 'furn_rug_cloud', cat: 'rug', zh: '云朵白地毯', en: 'Cloud Fluff Rug', descZh: '蓬松得像一片刚刚飘落地板的白云。', descEn: 'Dreamy cloud-shaped plush floor rug.', price: 270, rarity: 'uncommon', w: 4, h: 2, place: 'rug', rot: false, colors: ['#ffffff', '#d6ecff', '#a8d5ff'], shape: 'rug_oval' },
  { id: 'furn_rug_rainbow', cat: 'rug', zh: '彩虹条纹毯', en: 'Rainbow Arch Rug', descZh: '七色彩虹弧线编织的快乐入口毯。', descEn: 'Bright pastel rainbow woven area rug.', price: 360, rarity: 'rare', w: 4, h: 2, place: 'rug', rot: false, colors: ['#ff7597', '#ffe066', '#6ed4ff'], shape: 'rug_rect' },
  { id: 'furn_rug_tatami', cat: 'rug', zh: '樱花和风席', en: 'Sakura Mat', descZh: '镶着樱花绣边的雅致茶室垫子。', descEn: 'Woven bamboo mat bordered with pink sakura.', price: 230, rarity: 'uncommon', w: 4, h: 2, place: 'rug', rot: false, colors: ['#d4de99', '#ff9ec4', '#788547'], shape: 'rug_rect', eventId: 'event_spring' },
  { id: 'furn_rug_snow', cat: 'rug', zh: '雪花绒地毯', en: 'Snowflake Velvet Rug', descZh: '冰蓝底色点缀雪花图案的冬日长毯。', descEn: 'Frosty ice-blue rug patterned with snowflakes.', price: 280, rarity: 'rare', w: 4, h: 2, place: 'rug', rot: false, colors: ['#9cd9ff', '#ffffff', '#5ea6e0'], shape: 'rug_oval', eventId: 'event_christmas' },

  // === LIGHTING & WINDOWS (14) ===
  { id: 'furn_lamp_table', cat: 'lighting', zh: '暖光布艺台灯', en: 'Warm Bedside Lamp', descZh: '散发金黄柔和灯光的经典布罩台灯。', descEn: 'Cozy fabric lampshade casting a warm amber glow.', price: 150, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#ffd875', '#ffeeb0', '#8f5536'], shape: 'lamp_table' },
  { id: 'furn_lamp_floor', cat: 'lighting', zh: '落地暖光立灯', en: 'Tall Cozy Floor Lamp', descZh: '角落里静静守护夜晚的木架落地灯。', descEn: 'Tall wooden floor lamp brightening reading corners.', price: 240, rarity: 'common', w: 1, h: 2, place: 'floor', rot: false, act: 'light', colors: ['#ffe285', '#fff4c7', '#945b39'], shape: 'lamp_floor' },
  { id: 'furn_lamp_moon', cat: 'lighting', zh: '悬浮月亮小夜灯', en: 'Moon Glow Nightlight', descZh: '发出柔和珍珠光的弯月造型台灯。', descEn: 'Dreamy glowing crescent nightlight.', price: 320, rarity: 'rare', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#fff0a6', '#ffd252', '#5b448a'], shape: 'lamp_table' },
  { id: 'furn_lamp_mushroom', cat: 'lighting', zh: '荧光蘑菇灯', en: 'Glowing Toadstool Lamp', descZh: '带着微光的童话红白小蘑菇灯。', descEn: 'Whimsical mushroom lamp softly lighting the floor.', price: 230, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#ff7d91', '#fff2c9', '#ffe8f0'], shape: 'lamp_table' },
  { id: 'furn_lantern_lunar', cat: 'lighting', zh: '锦绣红灯笼', en: 'Festive Red Lantern', descZh: '垂着金穗的新年大红灯笼，挂起满满福气！', descEn: 'Glowing crimson festival lantern with golden tassels.', price: 280, rarity: 'rare', w: 1, h: 2, place: 'wall', rot: false, act: 'light', colors: ['#eb3b4d', '#ffd44d', '#ff9944'], shape: 'lantern', eventId: 'event_lunar' },
  { id: 'furn_pumpkin_lantern', cat: 'lighting', zh: '微笑南瓜灯', en: 'Jack-o-Lantern', descZh: '发出橙色温暖烛光的可爱南瓜灯。', descEn: 'Smiling carved pumpkin glowing with candlelight.', price: 220, rarity: 'rare', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#ff852b', '#ffe866', '#529c3e'], shape: 'pumpkin', eventId: 'event_halloween' },
  { id: 'furn_fairy_lights', cat: 'lighting', zh: '星光串灯', en: 'Twinkle Fairy Lights', descZh: '挂在墙面上的金色小灯泡串，浪漫满分！', descEn: 'Warm golden string lights twinkling along the wall.', price: 210, rarity: 'uncommon', w: 3, h: 1, place: 'wall', rot: false, act: 'light', colors: ['#ffe478', '#fff8d4', '#8f69b8'], shape: 'lights' },
  { id: 'furn_window_star', cat: 'window', zh: '月夜木格窗', en: 'Starry Lattice Window', descZh: '能望见弯弯月亮与满天繁星的紫框木窗。', descEn: 'Classic wood-framed window overlooking moon and stars.', price: 320, rarity: 'common', w: 3, h: 2, place: 'wall', rot: false, colors: ['#6e4d94', '#1d2252', '#ffe878'], shape: 'window' },
  { id: 'furn_window_round', cat: 'window', zh: '圆拱花窗', en: 'Arched Cottage Window', descZh: '垂着蕾丝小窗帘的优雅圆拱窗。', descEn: 'Charming arched window with pastel draped curtains.', price: 420, rarity: 'rare', w: 3, h: 2, place: 'wall', rot: false, colors: ['#ffbfd8', '#8ad4ff', '#ffffff'], shape: 'window' },
  { id: 'furn_window_porthole', cat: 'window', zh: '海洋船舱圆窗', en: 'Ocean Porthole Window', descZh: '镶嵌黄铜边、能看见小海鸥的航海圆窗！', descEn: 'Brass porthole window gazing out at sparkling waves.', price: 380, rarity: 'uncommon', w: 2, h: 2, place: 'wall', rot: false, colors: ['#ffd452', '#4fc3ff', '#ffffff'], shape: 'window_round', eventId: 'event_summer' },
  { id: 'furn_candle_cluster', cat: 'lighting', zh: '香薰蜡烛台', en: 'Aroma Candle Trio', descZh: '散发薰衣草香气的梦幻三支蜡烛。', descEn: 'Three lavender-scented candles flickering gently.', price: 180, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#fff3d6', '#ff9e3d', '#ffd452'], shape: 'lamp_table' },
  { id: 'furn_neon_heart', cat: 'lighting', zh: '粉紫霓虹灯牌', en: 'Neon Heart Sign', descZh: '街机风的粉红爱心发光壁灯！', descEn: 'Glowing retro pixel-heart neon wall sign.', price: 420, rarity: 'rare', w: 2, h: 1, place: 'wall', rot: false, act: 'light', colors: ['#ff66aa', '#ffb8e0', '#66e0ff'], shape: 'wall_art' },
  { id: 'furn_star_mobile', cat: 'lighting', zh: '垂吊星星灯', en: 'Hanging Star Lamp', descZh: '天花板垂下来的立体星星纸灯笼。', descEn: 'Suspended glowing paper star lantern.', price: 290, rarity: 'uncommon', w: 1, h: 1, place: 'wall', rot: false, act: 'light', colors: ['#ffe870', '#ffffff', '#a682e8'], shape: 'lantern' },
  { id: 'furn_snow_globe_lamp', cat: 'lighting', zh: '水晶雪花灯', en: 'Snowglobe Lamp', descZh: '里面飘着细碎金粉与雪花的台灯。', descEn: 'Luminous glass snowglobe lamp filled with glitter.', price: 390, rarity: 'rare', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#9ee8ff', '#ffffff', '#ffd452'], shape: 'lamp_table', eventId: 'event_christmas' },

  // === PLANTS & WALL DECOR & SEASONAL (28) ===
  { id: 'furn_plant_hanging', cat: 'plant', zh: '垂吊绿萝盆栽', en: 'Hanging Fern Basket', descZh: '郁郁葱葱垂下藤蔓的吊篮绿植。', descEn: 'Lush trailing green fern suspended in a woven basket.', price: 160, rarity: 'common', w: 1, h: 2, place: 'wall', rot: false, colors: ['#5fc458', '#3c8c3a', '#c9854d'], shape: 'hanging_plant' },
  { id: 'furn_plant_monstera', cat: 'plant', zh: '龟背竹陶瓷盆', en: 'Potted Monstera', descZh: '摆在窗边生机勃勃的大叶龟背竹。', descEn: 'Broad-leaved tropical monstera in a clay pot.', price: 190, rarity: 'common', w: 1, h: 2, place: 'floor', rot: false, colors: ['#52b55a', '#2e7d3b', '#d97e54'], shape: 'tall_plant' },
  { id: 'furn_plant_sakura', cat: 'plant', zh: '室内樱花树盆景', en: 'Indoor Sakura Tree', descZh: '开满粉色花朵的梦幻小樱树！', descEn: 'Blooming miniature cherry blossom tree in a wooden tub.', price: 540, rarity: 'epic', w: 2, h: 3, place: 'floor', rot: false, colors: ['#ffa6c9', '#ffd9e8', '#7d4e38'], shape: 'tall_plant', eventId: 'event_spring' },
  { id: 'furn_plant_sunflower', cat: 'plant', zh: '向日葵花瓶', en: 'Sunflower Vase', descZh: '装满金黄向日葵的玻璃小花瓶。', descEn: 'Cheerful sunny sunflowers brightening any shelf.', price: 140, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, colors: ['#ffe04d', '#5eb854', '#a8ebff'], shape: 'small_plant' },
  { id: 'furn_plant_bamboo', cat: 'plant', zh: '富贵竹青瓷瓶', en: 'Lucky Bamboo Pot', descZh: '青绿挺拔的小竹子，滚滚熊猫的最爱！', descEn: 'Fresh stalks of lucky bamboo in a jade pot.', price: 210, rarity: 'uncommon', w: 1, h: 2, place: 'floor', rot: false, colors: ['#72d65e', '#439638', '#78cfc4'], shape: 'tall_plant' },
  { id: 'furn_plant_tulip', cat: 'plant', zh: '粉蓝郁金香盒', en: 'Tulip Window Box', descZh: '开着三朵鲜艳郁金香的木花槽。', descEn: 'Pastel tulips blooming in a neat cedar planter.', price: 180, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, colors: ['#ff75a0', '#63c45a', '#b57445'], shape: 'small_plant' },
  { id: 'furn_plant_lavender', cat: 'plant', zh: '薰衣草花盆', en: 'Potted Lavender', descZh: '散发淡淡甜香的紫色薰衣草盆栽。', descEn: 'Fragrant violet lavender spikes in a cream pot.', price: 170, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, colors: ['#9d74e6', '#67b560', '#fff7ee'], shape: 'small_plant' },
  { id: 'furn_plant_succulent', cat: 'plant', zh: '圆滚滚多肉拼盘', en: 'Succulent Terrarium', descZh: '像小莲花一样可爱的迷你多肉组合。', descEn: 'Rosette succulents arranged in a glass terrarium.', price: 150, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, colors: ['#78d6a8', '#ff94b8', '#d48d55'], shape: 'small_plant' },
  { id: 'furn_wall_landscape', cat: 'wall', zh: '山景油画框', en: 'Meadow Painting', descZh: '画着夕阳草原的小巧实木画框。', descEn: 'Framed pixel landscape of rolling sunlit hills.', price: 160, rarity: 'common', w: 2, h: 1, place: 'wall', rot: false, colors: ['#7ac7ff', '#6fd468', '#8f5232'], shape: 'wall_art' },
  { id: 'furn_wall_paw_frame', cat: 'wall', zh: '宠物全家福相框', en: 'Pet Portrait Frame', descZh: '印着金色小爪印的纪念画框！', descEn: 'Golden-trimmed photo frame celebrating best friends.', price: 220, rarity: 'uncommon', w: 1, h: 1, place: 'wall', rot: false, colors: ['#ffd86b', '#ff9eb8', '#ffffff'], shape: 'wall_art' },
  { id: 'furn_wall_shelf_stars', cat: 'wall', zh: '星星摆件壁架', en: 'Star Shelf', descZh: '放着小星星和迷你盆栽的挂墙木架。', descEn: 'Floating wall shelf holding a golden star trophy.', price: 210, rarity: 'common', w: 2, h: 1, place: 'wall', rot: false, colors: ['#a6623d', '#ffd84d', '#6ac468'], shape: 'wall_shelf' },
  { id: 'furn_wall_clock', cat: 'wall', zh: '咕咕猫头鹰挂钟', en: 'Cuckoo Owlet Clock', descZh: '每逢整点好像会眨眨眼的复古挂钟。', descEn: 'Charming wooden wall clock shaped like an owlet.', price: 260, rarity: 'uncommon', w: 1, h: 2, place: 'wall', rot: false, colors: ['#b87346', '#fff7e6', '#ffd44d'], shape: 'wall_clock' },
  { id: 'furn_wall_garland', cat: 'wall', zh: '派对彩旗横幅', en: 'Party Bunting Banner', descZh: '缤纷三角小彩旗，瞬间充满庆祝气氛！', descEn: 'Festive pastel pennant banner strung across the wall.', price: 150, rarity: 'common', w: 3, h: 1, place: 'wall', rot: false, colors: ['#ff7da8', '#ffe05c', '#6ed4ff'], shape: 'lights' },
  { id: 'furn_wall_wreath_xmas', cat: 'wall', zh: '圣诞冬青花环', en: 'Holiday Holly Wreath', descZh: '系着红丝带的常青松枝圣诞花环。', descEn: 'Pine wreath adorned with holly berries and red bow.', price: 260, rarity: 'rare', w: 2, h: 2, place: 'wall', rot: false, colors: ['#3e964a', '#eb3b50', '#ffd44d'], shape: 'wreath', eventId: 'event_christmas' },
  { id: 'furn_wall_poster_pixel', cat: 'wall', zh: '电玩英雄海报', en: 'Retro Game Poster', descZh: '像素勇者与星尘猫冒险主题海报。', descEn: 'Vibrant retro adventure poster from the arcade.', price: 180, rarity: 'common', w: 1, h: 2, place: 'wall', rot: false, colors: ['#5c3d99', '#57e3ff', '#ffd44d'], shape: 'wall_art' },
  { id: 'furn_wall_mirror', cat: 'wall', zh: '泡泡糖圆镜', en: 'Pastel Oval Mirror', descZh: '给宠物整理仪容用的镶花小镜子。', descEn: 'Scalloped vanity mirror for fashion checkups.', price: 230, rarity: 'uncommon', w: 1, h: 2, place: 'wall', rot: false, colors: ['#ff9ec4', '#d6f5ff', '#ffffff'], shape: 'wall_art' },
  { id: 'furn_decor_xmas_tree', cat: 'decor', zh: '闪亮圣诞树', en: 'Sparkling Xmas Tree', descZh: '挂满彩球与金色树顶星的大圣诞树！', descEn: 'Evergreen tree twinkling with ornaments and gold star.', price: 580, rarity: 'epic', w: 2, h: 3, place: 'floor', rot: false, act: 'light', colors: ['#3c9648', '#eb445a', '#ffe052'], shape: 'xmas_tree', eventId: 'event_christmas' },
  { id: 'furn_decor_cake_tower', cat: 'decor', zh: '生日三层大蛋糕', en: '3-Tier Birthday Cake', descZh: '插着金色蜡烛的梦幻三层草莓派对蛋糕！', descEn: 'Grand three-tier celebration cake topped with candles.', price: 480, rarity: 'epic', w: 2, h: 2, place: 'floor', rot: false, act: 'light', colors: ['#fff7fa', '#ff7da8', '#ffd84d'], shape: 'cake_tower', eventId: 'event_birthday' },
  { id: 'furn_decor_gift_stack', cat: 'decor', zh: '丝带礼物礼盒堆', en: 'Ribbon Gift Stack', descZh: '包得漂漂亮亮等待拆封的礼物堆！', descEn: 'Tower of wrapped pastel presents tied in satin bows.', price: 220, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, colors: ['#ff7597', '#6ed4ff', '#ffd84d'], shape: 'gift' },
  { id: 'furn_decor_kumquat', cat: 'decor', zh: '新春金桔盆栽', en: 'Lucky Tangerine Tree', descZh: '结满金灿灿小桔子的新年招财树！', descEn: 'Miniature citrus tree symbolizing Lunar New Year luck.', price: 320, rarity: 'rare', w: 1, h: 2, place: 'floor', rot: false, colors: ['#ff942e', '#52b554', '#eb3b4d'], shape: 'tall_plant', eventId: 'event_lunar' },
  { id: 'furn_decor_balloon_arch', cat: 'decor', zh: '派对彩色气球束', en: 'Party Balloon Bouquet', descZh: '飘在房间里的粉紫金三色氦气球！', descEn: 'Floating cluster of pastel party balloons.', price: 240, rarity: 'uncommon', w: 1, h: 2, place: 'floor', rot: false, colors: ['#ff85b8', '#9c78eb', '#ffd84d'], shape: 'balloons', eventId: 'event_birthday' },
  { id: 'furn_decor_globe', cat: 'decor', zh: '星空地球仪', en: 'Starry Brass Globe', descZh: '记录世界奇迹与季节旅行的复古地球仪。', descEn: 'Rotating celestial globe on a brass stand.', price: 290, rarity: 'uncommon', w: 1, h: 1, place: 'floor', rot: false, colors: ['#4a82d4', '#82d478', '#ffd452'], shape: 'globe' },
  { id: 'furn_decor_trophy_shelf', cat: 'decor', zh: '冠军奖杯陈列架', en: 'Trophy Display Stand', descZh: '摆放着小游戏金杯与徽章的荣誉架。', descEn: 'Showcase stand displaying gleaming arcade trophies.', price: 420, rarity: 'rare', w: 1, h: 2, place: 'floor', rot: false, colors: ['#ffd84d', '#8e5a38', '#ff6b9e'], shape: 'bookshelf' },
  { id: 'furn_decor_bathtub', cat: 'decor', zh: '泡泡小浴缸', en: 'Bubble Kitty Tub', descZh: '装着满满温水与白色肥皂泡的萌宠浴缸！', descEn: 'Cozy clawfoot tub brimming with fluffy soap bubbles.', price: 460, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: true, act: 'play', colors: ['#ffffff', '#8ee3ff', '#ffd452'], shape: 'tub' },
  { id: 'furn_decor_picnic_basket', cat: 'decor', zh: '野餐花篮', en: 'Spring Picnic Hamper', descZh: '装满小三明治和鲜花的春日竹篮。', descEn: 'Woven hamper packed with spring snacks and blooms.', price: 190, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, colors: ['#d49552', '#ff8fb8', '#ffffff'], shape: 'gift', eventId: 'event_spring' },
  { id: 'furn_decor_surfboard', cat: 'decor', zh: '夏日冲浪板', en: 'Tropical Surfboard', descZh: '画着海浪与木槿花的凉爽靠墙冲浪板。', descEn: 'Sunny striped surfboard leaning ready for beach waves.', price: 290, rarity: 'uncommon', w: 1, h: 2, place: 'floor', rot: false, colors: ['#52d1ff', '#ff94b8', '#ffe05c'], shape: 'surfboard', eventId: 'event_summer' },
  { id: 'furn_decor_cauldron', cat: 'decor', zh: '糖果魔法小坩埚', en: 'Candy Witch Cauldron', descZh: '咕嘟咕嘟冒着紫色星星泡泡的糖果锅！', descEn: 'Bubbling violet cauldron brewing sweet Halloween treats.', price: 340, rarity: 'rare', w: 1, h: 1, place: 'floor', rot: false, act: 'light', colors: ['#4a376e', '#9966ff', '#ffe052'], shape: 'tub', eventId: 'event_halloween' },
  { id: 'furn_decor_snowman', cat: 'decor', zh: '微笑小雪人摆件', en: 'Indoor Mini Snowman', descZh: '戴着红围巾永不融化的魔法小雪人！', descEn: 'Magical non-melting mini snowman wearing a red scarf.', price: 280, rarity: 'rare', w: 1, h: 2, place: 'floor', rot: false, colors: ['#ffffff', '#eb445a', '#ff9933'], shape: 'snowman', eventId: 'event_christmas' },

  // === SIGNATURE PET ROOM FURNITURE (20) ===
  { id: 'furn_dog_house', cat: 'bed', zh: '暖木小狗屋', en: 'Wooden Doghouse Bed', descZh: '红顶原木打造的专属狗狗小木屋，睡在里面安全感满满！', descEn: 'Classic red-roofed wooden doghouse lined with a plush cushion.', price: 380, rarity: 'uncommon', w: 2, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#e08948', '#d94c4c', '#5c3118'], shape: 'dog_house' },
  { id: 'furn_blue_paw_sofa', cat: 'seating', zh: '蓝爪印大沙发', en: 'Blue Paw Loveseat', descZh: '印着白色小爪印的蓬松蓝色布艺沙发。', descEn: 'Plush royal-blue loveseat stamped with a cozy paw cushion.', price: 420, rarity: 'uncommon', w: 3, h: 2, place: 'floor', rot: true, act: 'sit', colors: ['#4d82e6', '#8cb5ff', '#ffffff'], shape: 'sofa' },
  { id: 'furn_bone_toy', cat: 'toy', zh: '金骨头与网球', en: 'Bone & Tennis Ball', descZh: '狗狗最爱的弹力网球和美味大骨头！', descEn: 'Chewy biscuit bone and bouncy tennis ball pair.', price: 110, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#ffdf80', '#9ee848', '#d99e4c'], shape: 'toy_bone' },
  { id: 'furn_wall_ribbons', cat: 'wall', zh: '冠军蝴蝶结奖牌墙', en: 'Award Ribbon Display', descZh: '挂着金奖杯与粉蓝荣誉勋章的展示架。', descEn: 'Wall display of gold trophies and pastel prize ribbons.', price: 240, rarity: 'uncommon', w: 2, h: 1, place: 'wall', rot: false, colors: ['#ffd84d', '#ff75a0', '#62b5ff'], shape: 'wall_ribbons' },
  { id: 'furn_kitty_face_bed', cat: 'bed', zh: '粉嫩猫脸沙发床', en: 'Pastel Kitty Face Bed', descZh: '带着粉耳朵和胡须表情的软绵绵大猫窝！', descEn: 'Plush pastel pink kitty-shaped sofa bed.', price: 450, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#ff94ba', '#ffc9dd', '#ffffff'], shape: 'kitty_bed' },
  { id: 'furn_carrot_house', cat: 'bed', zh: '巨型胡萝卜小屋', en: 'Giant Carrot House', descZh: '橘澄澄带绿叶屋顶的魔法胡萝卜兔窝！', descEn: 'Oversized hollow carrot house topped with leafy sprouts.', price: 420, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#ff8833', '#5ec454', '#5c2c12'], shape: 'carrot_house' },
  { id: 'furn_vine_window', cat: 'window', zh: '绿藤阳光花拱窗', en: 'Vine Garden Arch Window', descZh: '缠绕翠绿藤蔓与小黄花的梦幻花园大窗。', descEn: 'Sunlit arched garden window draped in blooming vines.', price: 390, rarity: 'rare', w: 3, h: 2, place: 'wall', rot: false, colors: ['#a8683a', '#6ad463', '#8ce3ff'], shape: 'vine_window' },
  { id: 'furn_carrot_toy', cat: 'toy', zh: '脆甜胡萝卜玩具', en: 'Crunchy Carrot Toy', descZh: '兔兔最爱咬着玩的鲜嫩大胡萝卜。', descEn: 'Bright orange carrot prop ready for bunny nibbles.', price: 95, rarity: 'common', w: 1, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#ff7f2e', '#62c458', '#ffb878'], shape: 'toy_carrot' },
  { id: 'furn_bear_bed', cat: 'bed', zh: '蜜糖小熊大床', en: 'Honey Bear Face Bed', descZh: '有着圆耳朵和小熊笑脸的暖棕色棉软睡床。', descEn: 'Warm honey-brown plush bed shaped like a smiling bear.', price: 440, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#d68f4d', '#ffd4a6', '#ff94b2'], shape: 'kitty_bed' },
  { id: 'furn_honey_pot', cat: 'bowl', zh: '蜂蜜罐小圆桌', en: 'Drip Honey Jar Stand', descZh: '摆在木圆桌上冒着金黄甜蜜蜂蜜的HONEY罐！', descEn: 'Wooden pedestal topped with a brimming jar of sweet honey.', price: 240, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'eat', colors: ['#f2a629', '#b87240', '#ffe878'], shape: 'honey_pot' },
  { id: 'furn_teepee_tent', cat: 'toy', zh: '森林三角小帐篷', en: 'Cozy Forest Teepee', descZh: '可以在里面露营和玩躲猫猫的奶白条纹小帐篷。', descEn: 'Cream canvas indoor teepee tent for cozy cabin hideouts.', price: 480, rarity: 'rare', w: 2, h: 3, place: 'floor', rot: false, act: 'play', colors: ['#fff4e0', '#b87742', '#ffd45e'], shape: 'teepee' },
  { id: 'furn_rubber_duck_toy', cat: 'toy', zh: '大号橡皮小黄鸭', en: 'Giant Rubber Ducky', descZh: '一碰就会嘎嘎欢呼的亮黄色浴盆鸭伴侣！', descEn: 'Squeaky yellow rubber ducky friend for splash time.', price: 120, rarity: 'common', w: 1, h: 1, place: 'floor', rot: true, act: 'play', colors: ['#ffe047', '#ff8c38', '#ffffff'], shape: 'toy_duck' },
  { id: 'furn_clam_bed', cat: 'bed', zh: '珍珠大贝壳睡床', en: 'Giant Pearl Clam Bed', descZh: '流光溢彩的紫色大扇贝，里面铺着软乎乎珍珠垫。', descEn: 'Luminous lavender clam shell cradling a fluffy pearl pillow.', price: 540, rarity: 'epic', w: 3, h: 2, place: 'floor', rot: false, act: 'sleep', colors: ['#c285e8', '#ffe3f5', '#ffffff'], shape: 'clam_bed' },
  { id: 'furn_jellyfish_lamp', cat: 'lighting', zh: '夜光水母吊灯', en: 'Glowing Jellyfish Lamp', descZh: '垂着粉蓝触须轻轻发光的梦幻海底水母灯！', descEn: 'Bioluminescent jellyfish lamp drifting softly over the bed.', price: 420, rarity: 'rare', w: 1, h: 2, place: 'wall', rot: false, act: 'light', colors: ['#d69eff', '#8cf2ff', '#ffffff'], shape: 'jellyfish_lamp' },
  { id: 'furn_bubble_orb_tank', cat: 'decor', zh: '水晶泡泡鱼缸桌', en: 'Crystal Bubble Tank', descZh: '圆滚滚的透明泡泡水族球，里面有小鱼在吹泡泡！', descEn: 'Spherical ocean orb tank shimmering with rising bubbles.', price: 460, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'play', colors: ['#78e0ff', '#ff8cd1', '#4b73b8'], shape: 'bubble_tank' },
  { id: 'furn_coral_cluster', cat: 'plant', zh: '发光海藻珊瑚丛', en: 'Glowing Sea Coral', descZh: '粉色与海蓝交错的海底水草和可爱海星！', descEn: 'Vibrant underwater kelp and coral topped with a sea star.', price: 220, rarity: 'uncommon', w: 1, h: 2, place: 'floor', rot: false, colors: ['#4dd99c', '#ff7aa8', '#ffe066'], shape: 'coral' },
  { id: 'furn_bamboo_bed', cat: 'bed', zh: '竹林翠玉软床', en: 'Bamboo Frame Bed', descZh: '天然青竹搭成床架，配着柔嫩绿竹叶小枕头。', descEn: 'Handcrafted green bamboo bed with crisp white linens.', price: 420, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#6eb854', '#ffffff', '#c7deb2'], shape: 'bamboo_bed' },
  { id: 'furn_panda_scroll', cat: 'wall', zh: '「熊」字水墨挂轴', en: 'Calligraphy Scroll', descZh: '写着醒目「熊」字的雅致竹木国风挂画。', descEn: 'Traditional ink calligraphy wall scroll in serene bamboo trim.', price: 280, rarity: 'rare', w: 1, h: 2, place: 'wall', rot: false, colors: ['#f5eedc', '#3d5935', '#241c24'], shape: 'panda_scroll' },
  { id: 'furn_bamboo_clump', cat: 'plant', zh: '翠竹生辉竹丛', en: 'Tall Bamboo Grove', descZh: '挺拔青翠、随微风轻摇的一丛鲜竹！', descEn: 'Tall rustling stalks of fresh emerald bamboo.', price: 240, rarity: 'uncommon', w: 1, h: 3, place: 'floor', rot: false, colors: ['#63bd4b', '#3e8c32', '#9be67e'], shape: 'bamboo_clump' },
  { id: 'furn_hamster_wheel', cat: 'toy', zh: '木质大跑轮', en: 'Wooden Exercise Wheel', descZh: '点击就能呼呼飞转的仓鼠最爱健身大跑轮！', descEn: 'Giant wooden hamster wheel that spins fast when clicked!', price: 360, rarity: 'rare', w: 2, h: 2, place: 'floor', rot: false, act: 'play', colors: ['#d18b47', '#f7cf94', '#7a4522'], shape: 'hamster_wheel' },
  { id: 'furn_burrow_house', cat: 'bed', zh: '橡果树洞小窝', en: 'Acorn Burrow House', descZh: '木头雕成的圆拱洞穴小木屋，藏葵花籽的好地方！', descEn: 'Cozy timber burrow hideout for hoarding tasty seeds.', price: 380, rarity: 'uncommon', w: 2, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#d68b45', '#f2bd79', '#4f2814'], shape: 'burrow_house' },
  { id: 'furn_wall_tubes', cat: 'toy', zh: '空中透明爬爬管', en: 'Sky Climbing Tubes', descZh: '挂在半空的蓝白透明仓鼠管道隧道！', descEn: 'Overhead clear-blue hamster exploration tubes.', price: 320, rarity: 'rare', w: 3, h: 1, place: 'wall', rot: false, act: 'play', colors: ['#78d2ff', '#d4f2ff', '#ff9f40'], shape: 'hamster_tubes' },
  { id: 'furn_igloo_bed', cat: 'bed', zh: '雪砖圆顶冰屋', en: 'Snow Igloo Bed', descZh: '一块块蓝白雪砖砌成的极地圆顶小冰屋！', descEn: 'Cozy domed igloo sculpted from frosty blue snow bricks.', price: 480, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'sleep', colors: ['#eef8ff', '#9cd4ff', '#2d5c8f'], shape: 'igloo_bed' },
  { id: 'furn_ice_slide', cat: 'toy', zh: '晶莹极地冰滑梯', en: 'Crystal Ice Slide', descZh: '滑起来像在冰原上冲浪一样畅快的蓝冰滑梯！', descEn: 'Translucent frosty slide for penguins to belly-glide down!', price: 460, rarity: 'rare', w: 3, h: 2, place: 'floor', rot: true, act: 'play', colors: ['#a6e8ff', '#ffffff', '#63b8eb'], shape: 'ice_slide' },
  { id: 'furn_snow_pals', cat: 'decor', zh: '雪球与迷你企鹅摆件', en: 'Snowballs & Mini Pals', descZh: '圆滚滚的雪球和一对可爱冰雕小企鹅。', descEn: 'Fluffy snowballs and adorable mini penguin pals.', price: 210, rarity: 'uncommon', w: 2, h: 1, place: 'floor', rot: false, act: 'play', colors: ['#ffffff', '#4a6b96', '#ff9f38'], shape: 'snow_pals' },
  { id: 'furn_snowflake_window', cat: 'window', zh: '冰雪宫殿彩窗', en: 'Frost Palace Window', descZh: '能望见雪山极光、窗框缀满雪花的晶莹宫殿窗。', descEn: 'Frosted palace window overlooking snowy peaks and aurora.', price: 380, rarity: 'rare', w: 3, h: 2, place: 'wall', rot: false, colors: ['#8ac7ff', '#1b3d73', '#ffffff'], shape: 'ice_window' }
];

export const FURNITURE_ITEMS: FurnitureItem[] = SEEDS.map((s) => ({
  id: s.id,
  category: s.cat,
  name: { zh: s.zh, en: s.en },
  description: { zh: s.descZh, en: s.descEn },
  price: s.price,
  rarity: s.rarity,
  width: s.w,
  height: s.h,
  placement: s.place,
  rotatable: s.rot,
  interactAction: s.act,
  colors: s.colors,
  shape: s.shape,
  eventId: s.eventId
}));

export const FURNITURE_MAP: Record<string, FurnitureItem> = Object.fromEntries(
  FURNITURE_ITEMS.map((f) => [f.id, f])
);

export const THEME_MAP: Record<string, RoomTheme> = Object.fromEntries(
  ROOM_THEMES.map((t) => [t.id, t])
);

export interface ToyItem {
  id: string;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
  price: number;
  rarity: PetRarity;
  happinessGain: number;
  expGain: number;
  colors: [string, string, string];
}

export const TOY_ITEMS: ToyItem[] = [
  { id: 'toy_yarn_ball', name: { zh: '粉红毛线球', en: 'Pink Yarn Ball' }, description: { zh: '滚来滚去的软绵毛线球，猫咪百玩不厌！', en: 'Bouncy pink yarn ball pets love batting around.' }, price: 80, rarity: 'common', happinessGain: 18, expGain: 16, colors: ['#ff6699', '#ffc2d6', '#d6336c'] },
  { id: 'toy_plush_fish', name: { zh: '蓝纹小鱼玩偶', en: 'Blue Plush Fish' }, description: { zh: '塞满猫薄荷的蓝色鱼抱枕。', en: 'Catnip-stuffed blue fish pillow for wrestling.' }, price: 95, rarity: 'common', happinessGain: 20, expGain: 18, colors: ['#529eff', '#b8e0ff', '#ffffff'] },
  { id: 'toy_tennis_ball', name: { zh: '弹力网球', en: 'Bouncy Tennis Ball' }, description: { zh: '一抛就能弹老高的亮绿网球！', en: 'High-bounce neon tennis ball for fetch sessions.' }, price: 75, rarity: 'common', happinessGain: 18, expGain: 15, colors: ['#a6ed47', '#ffffff', '#6eb823'] },
  { id: 'toy_feather_wand', name: { zh: '彩虹逗猫棒', en: 'Feather Teaser Wand' }, description: { zh: '铃铛配彩色羽毛，挥一下立刻扑过来！', en: 'Fluttering rainbow feather wand with tiny bell.' }, price: 120, rarity: 'uncommon', happinessGain: 24, expGain: 22, colors: ['#ff7597', '#ffe05c', '#6ed4ff'] },
  { id: 'toy_squeaky_duck', name: { zh: '啾啾小黄鸭', en: 'Squeaky Duck' }, description: { zh: '捏一下就会嘎嘎叫的快乐小鸭！', en: 'Cheerful rubber ducky that squeaks on every bounce.' }, price: 90, rarity: 'common', happinessGain: 19, expGain: 16, colors: ['#ffe047', '#ff8c38', '#ffffff'] },
  { id: 'toy_carrot_plush', name: { zh: '抱抱胡萝卜', en: 'Plush Carrot' }, description: { zh: '兔兔专用柔软大胡萝卜抱枕。', en: 'Oversized fluffy carrot plushie for bunny kicks.' }, price: 95, rarity: 'common', happinessGain: 20, expGain: 18, colors: ['#ff8538', '#68cf59', '#ffbd80'] },
  { id: 'toy_bubble_wand', name: { zh: '梦幻泡泡棒', en: 'Bubble Wand' }, description: { zh: '吹出彩虹光彩肥皂泡的神奇魔法棒！', en: 'Blows shimmering rainbow bubbles across the room.' }, price: 150, rarity: 'rare', happinessGain: 28, expGain: 25, colors: ['#8ae8ff', '#ffb8f0', '#ffffff'] },
  { id: 'toy_star_wand', name: { zh: '星愿仙女棒', en: 'Starlight Baton' }, description: { zh: '挥舞时洒下点点金色星尘。', en: 'Leaves tiny golden pixel sparkles when waved.' }, price: 240, rarity: 'epic', happinessGain: 34, expGain: 32, colors: ['#ffe052', '#a878ff', '#ffffff'] },
  { id: 'toy_frisbee', name: { zh: '彩虹飞盘', en: 'Rainbow Frisbee' }, description: { zh: '轻巧好接的室内外运动飞盘。', en: 'Aerodynamic pastel disc for energetic leaps.' }, price: 110, rarity: 'uncommon', happinessGain: 22, expGain: 20, colors: ['#ff6b9e', '#ffe05c', '#54d9ff'] },
  { id: 'toy_bell_ball', name: { zh: '叮当铃铛球', en: 'Jingle Bell Ball' }, description: { zh: '滚动时会发出清脆铃声的镂空小球。', en: 'Hollow pastel ball with a cheerful jingle bell inside.' }, price: 100, rarity: 'common', happinessGain: 20, expGain: 18, colors: ['#b894ff', '#ffd84d', '#ffffff'] },
  { id: 'toy_glow_orb', name: { zh: '月光漂浮球', en: 'Moonlight Orb' }, description: { zh: '散发温柔极光微光的奇幻漂浮球！', en: 'Enchanted luminous orb floating lazily mid-air.' }, price: 280, rarity: 'epic', happinessGain: 36, expGain: 35, colors: ['#72e8ff', '#ff94e0', '#ffffff'] },
  { id: 'toy_plush_bear', name: { zh: '抱抱泰迪熊', en: 'Cuddle Teddy' }, description: { zh: '系着红丝带的怀旧小泰迪熊，睡觉也能抱着。', en: 'Classic stitched teddy bear with a crimson bow.' }, price: 130, rarity: 'uncommon', happinessGain: 25, expGain: 22, colors: ['#c98855', '#ff5978', '#fff2d6'] }
];

export const TOY_MAP: Record<string, ToyItem> = Object.fromEntries(
  TOY_ITEMS.map((t) => [t.id, t])
);
