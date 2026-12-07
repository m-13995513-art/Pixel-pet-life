import { AchievementDef, EventDef, QuestCategory, QuestDef, QuestMetric } from '../types/game';

export const SPECIAL_EVENTS: EventDef[] = [
  {
    id: 'event_christmas',
    name: { zh: '雪夜圣诞派对', en: 'Winter Snow Festival' },
    season: { zh: '冬季庆典', en: 'Winter Holiday' },
    description: { zh: '壁炉暖暖，圣诞树挂满彩灯，收集雪花徽章兑换节日限定礼！', en: 'Warm hearths, glowing trees, and cozy snow collectibles!' },
    themeId: 'theme_winter_wonder',
    bannerColor: '#b83d4f',
    accentColor: '#ffd452',
    collectibles: [
      { id: 'col_xmas_bell', name: { zh: '金色雪橇铃', en: 'Golden Sleigh Bell' }, price: 30, colors: ['#ffd84d', '#e84359', '#ffffff'] },
      { id: 'col_xmas_globe', name: { zh: '驯鹿水晶球', en: 'Reindeer Snowglobe' }, price: 45, colors: ['#9ce8ff', '#b57245', '#ffffff'] },
      { id: 'col_xmas_stocking', name: { zh: '毛绒圣诞袜', en: 'Cozy Gift Stocking' }, price: 25, colors: ['#eb445a', '#ffffff', '#69cf59'] }
    ]
  },
  {
    id: 'event_halloween',
    name: { zh: '糖果南瓜之夜', en: 'Spooky Candy Night' },
    season: { zh: '万圣节', en: 'Halloween' },
    description: { zh: '一点也不可怕的甜心万圣派对！用糖果换南瓜家具吧。', en: 'Sweet, non-scary pumpkin lantern festivities and costume fun!' },
    themeId: 'theme_halloween_manor',
    bannerColor: '#5c3487',
    accentColor: '#ff9638',
    collectibles: [
      { id: 'col_hallo_candy', name: { zh: '幽灵糖果罐', en: 'Ghost Candy Jar' }, price: 30, colors: ['#ff9638', '#ffffff', '#9966ff'] },
      { id: 'col_hallo_broom', name: { zh: '迷你魔法扫帚', en: 'Mini Star Broom' }, price: 40, colors: ['#b87644', '#ffd84d', '#6e47a8'] },
      { id: 'col_hallo_potion', name: { zh: '粉紫魔法药水', en: 'Berry Potion Flask' }, price: 35, colors: ['#ff70c8', '#a66bff', '#ffffff'] }
    ]
  },
  {
    id: 'event_lunar',
    name: { zh: '锦绣花灯新春', en: 'Lunar Lantern Festival' },
    season: { zh: '春节庆典', en: 'Lunar New Year' },
    description: { zh: '张灯结彩放烟花！祝你和小宠新的一年健康快乐、财源滚滚！', en: 'Glowing red lanterns, lucky tangerines, and joyful new beginnings!' },
    themeId: 'theme_lunar_lantern',
    bannerColor: '#b82a3b',
    accentColor: '#ffd84d',
    collectibles: [
      { id: 'col_lunar_envelope', name: { zh: '福气金红包', en: 'Lucky Red Packet' }, price: 25, colors: ['#eb3b4d', '#ffd84d', '#fff0c4'] },
      { id: 'col_lunar_knot', name: { zh: '平安中国结', en: 'Harmony Silk Knot' }, price: 35, colors: ['#e63946', '#ffd44d', '#ff9944'] },
      { id: 'col_lunar_jade', name: { zh: '祥云玉佩', en: 'Cloud Jade Charm' }, price: 50, colors: ['#6ae0b8', '#ffd84d', '#ffffff'] }
    ]
  },
  {
    id: 'event_spring',
    name: { zh: '樱花野餐季', en: 'Sakura Blossom Picnic' },
    season: { zh: '春季物语', en: 'Spring Bloom' },
    description: { zh: '樱花飞舞的春天，在粉色榻榻米上和小宠享用甜点吧！', en: 'Cherry blossoms drifting through the window during spring picnics.' },
    themeId: 'theme_sakura_tea',
    bannerColor: '#db6c98',
    accentColor: '#ffe3ee',
    collectibles: [
      { id: 'col_spring_petal', name: { zh: '樱花标本瓶', en: 'Blossom Bottle' }, price: 30, colors: ['#ffa6c9', '#ffffff', '#8ce0ff'] },
      { id: 'col_spring_kite', name: { zh: '燕子纸鸢', en: 'Swallow Kite' }, price: 40, colors: ['#7ac7ff', '#ff94b8', '#ffd84d'] },
      { id: 'col_spring_tea', name: { zh: '春茶紫砂壶', en: 'Blossom Teapot' }, price: 45, colors: ['#ff9ec4', '#72c468', '#ffffff'] }
    ]
  },
  {
    id: 'event_summer',
    name: { zh: '海风泡泡夏日', en: 'Sunny Beach Splash' },
    season: { zh: '夏日海滩', en: 'Summer Splash' },
    description: { zh: '海鸥鸣叫、浪花阵阵，一起来钓鱼吃冰淇淋吧！', en: 'Ocean breezes, fishing docks, and refreshing ice cream cones!' },
    themeId: 'theme_beach_bungalow',
    bannerColor: '#378ec9',
    accentColor: '#ffe052',
    collectibles: [
      { id: 'col_summer_conch', name: { zh: '海螺风铃', en: 'Seashell Windchime' }, price: 30, colors: ['#ff9ec4', '#7ce8ff', '#ffffff'] },
      { id: 'col_summer_bottle', name: { zh: '星砂漂流瓶', en: 'Star Sand Bottle' }, price: 35, colors: ['#7ce8ff', '#ffd86b', '#ffffff'] },
      { id: 'col_summer_umbrella', name: { zh: '彩虹沙滩伞', en: 'Mini Beach Parasol' }, price: 45, colors: ['#ff6b9e', '#ffe052', '#54d9ff'] }
    ]
  },
  {
    id: 'event_birthday',
    name: { zh: '闪亮生日周年庆', en: 'Pet Birthday Bash' },
    season: { zh: '纪念派对', en: 'Celebration' },
    description: { zh: '随时开启的温馨生日派对，点亮三层蛋糕许个愿吧！', en: 'Light the candles on a three-tier cake and celebrate every milestone!' },
    themeId: 'theme_lavender_cozy',
    bannerColor: '#8c56b8',
    accentColor: '#ff85b8',
    collectibles: [
      { id: 'col_bday_crown', name: { zh: '寿星金色皇冠', en: 'Birthday Tiara' }, price: 40, colors: ['#ffd84d', '#ff75a8', '#ffffff'] },
      { id: 'col_bday_card', name: { zh: '手写祝福贺卡', en: 'Pop-up Greeting Card' }, price: 25, colors: ['#fff7ee', '#ff6b9e', '#7ac7ff'] },
      { id: 'col_bday_confetti', name: { zh: '彩虹礼花筒', en: 'Confetti Popper' }, price: 35, colors: ['#ff6b9e', '#ffe052', '#6ed4ff'] }
    ]
  }
];

export const EVENT_MAP: Record<string, EventDef> = Object.fromEntries(
  SPECIAL_EVENTS.map((e) => [e.id, e])
);

const METRIC_LABELS: Record<QuestMetric, { zh: string; en: string; icon: string }> = {
  feed_count: { zh: '喂食宠物', en: 'Feed Pets', icon: 'food' },
  play_count: { zh: '陪宠物玩耍', en: 'Play with Pets', icon: 'toy' },
  bath_count: { zh: '给宠物洗澡', en: 'Bathe Pets', icon: 'bath' },
  brush_count: { zh: '给宠物梳毛', en: 'Brush Pet Fur', icon: 'brush' },
  sleep_count: { zh: '让宠物休息', en: 'Tuck Pet to Rest', icon: 'sleep' },
  pet_click_count: { zh: '抚摸宠物互动', en: 'Pat & Greet Pets', icon: 'heart' },
  minigame_played: { zh: '游玩小游戏', en: 'Play Mini-Games', icon: 'arcade' },
  minigame_wins: { zh: '小游戏获胜', en: 'Win Mini-Games', icon: 'trophy' },
  coins_earned: { zh: '累计赚取金币', en: 'Earn Coins', icon: 'coin' },
  shop_buys: { zh: '在商店购物', en: 'Shop Purchases', icon: 'shop' },
  furniture_placed: { zh: '布置房间家具', en: 'Place Room Furniture', icon: 'sofa' },
  fashion_equipped: { zh: '给宠物搭配服饰', en: 'Style Pet Fashion', icon: 'shirt' },
  pets_owned: { zh: '收养宠物伙伴', en: 'Adopt Pet Friends', icon: 'paw' },
  foods_discovered: { zh: '解锁食物图鉴', en: 'Discover Foods', icon: 'food' },
  furniture_discovered: { zh: '解锁家具图鉴', en: 'Discover Furniture', icon: 'sofa' },
  fashion_discovered: { zh: '解锁服饰图鉴', en: 'Discover Outfits', icon: 'shirt' },
  pet_stage_teen: { zh: '培育至成长期', en: 'Raise to Teen Stage', icon: 'star' },
  pet_stage_adult: { zh: '培育至成年期', en: 'Raise to Adult Stage', icon: 'crown' },
  friendship_80: { zh: '亲密度达到80', en: 'Reach 80 Friendship', icon: 'heart' },
  friendship_100: { zh: '亲密度达到100', en: 'Reach 100 Friendship', icon: 'heart' },
  photo_taken: { zh: '拍摄纪念照片', en: 'Snap Memory Photos', icon: 'camera' },
  event_participated: { zh: '参加节日活动', en: 'Join Seasonal Events', icon: 'gift' },
  room_themes_owned: { zh: '收集房间主题', en: 'Collect Room Themes', icon: 'home' }
};

function generateQuests(): QuestDef[] {
  const quests: QuestDef[] = [];

  // 1. Daily Quests (15) - reset cleanly every local date
  const dailySpecs: [QuestMetric, number, number, number, string, string][] = [
    ['feed_count', 1, 100, 5, '每日：喂食宠物', 'Daily: Feed Your Pet'],
    ['feed_count', 3, 180, 8, '每日：美味加餐', 'Daily: Tasty Meals'],
    ['play_count', 1, 100, 5, '每日：快乐玩耍', 'Daily: Playtime Fun'],
    ['play_count', 3, 180, 8, '每日：活力运动', 'Daily: Active Play'],
    ['bath_count', 1, 110, 5, '每日：泡泡洗香香', 'Daily: Bubble Bath'],
    ['pet_click_count', 5, 90, 4, '每日：温柔抚摸', 'Daily: Gentle Pats'],
    ['pet_click_count', 12, 160, 8, '每日：亲密贴贴', 'Daily: Extra Cuddles'],
    ['minigame_played', 1, 120, 6, '每日：玩一局小游戏', 'Daily: Arcade Break'],
    ['minigame_played', 3, 220, 12, '每日：街机挑战者', 'Daily: Arcade Runner'],
    ['shop_buys', 1, 110, 5, '每日：逛逛商店', 'Daily: Window Shopper'],
    ['shop_buys', 2, 170, 8, '每日：满载而归', 'Daily: Treat Run'],
    ['feed_count', 2, 130, 6, '每日：早餐与晚餐', 'Daily: Morning & Supper'],
    ['play_count', 2, 140, 6, '每日：丢球互动', 'Daily: Toy Toss'],
    ['minigame_played', 2, 160, 8, '每日：欢乐双局', 'Daily: Double Play'],
    ['pet_click_count', 8, 120, 6, '每日：早安问候', 'Daily: Cozy Greeting']
  ];
  dailySpecs.forEach(([metric, target, coins, tokens, zh, en], i) => {
    quests.push({
      id: `q_daily_${i + 1}`,
      category: 'daily',
      title: { zh, en },
      description: {
        zh: `${METRIC_LABELS[metric].zh} ${target} 次`,
        en: `${METRIC_LABELS[metric].en} (${target})`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 35,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 2. Weekly Quests (15)
  const weeklySpecs: [QuestMetric, number, number, number][] = [
    ['feed_count', 10, 350, 18],
    ['feed_count', 25, 650, 30],
    ['play_count', 10, 350, 18],
    ['play_count', 20, 600, 28],
    ['bath_count', 5, 320, 15],
    ['minigame_played', 5, 380, 20],
    ['minigame_played', 12, 720, 35],
    ['coins_earned', 1000, 420, 22],
    ['coins_earned', 3000, 850, 40],
    ['shop_buys', 5, 340, 16],
    ['pet_click_count', 30, 360, 18],
    ['brush_count', 5, 320, 15],
    ['sleep_count', 5, 320, 15],
    ['photo_taken', 2, 340, 18],
    ['furniture_placed', 3, 360, 18]
  ];
  weeklySpecs.forEach(([metric, target, coins, tokens], i) => {
    quests.push({
      id: `q_weekly_${i + 1}`,
      category: 'weekly',
      title: {
        zh: `每周：${METRIC_LABELS[metric].zh} ×${target}`,
        en: `Weekly: ${METRIC_LABELS[metric].en} ×${target}`
      },
      description: {
        zh: `本周内达成 ${METRIC_LABELS[metric].zh} ${target} 次`,
        en: `Complete ${METRIC_LABELS[metric].en} ${target} times this week`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 80,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 3. Growth & Care Quests (15)
  const growthSpecs: [QuestMetric, number, number, number, string, string][] = [
    ['feed_count', 5, 160, 8, '细心投喂新手', 'First Meals'],
    ['feed_count', 20, 360, 15, '美食家饲养员', 'Gourmet Caretaker'],
    ['feed_count', 50, 720, 30, '五星级宠物厨师', 'Five-Star Pet Chef'],
    ['bath_count', 3, 180, 8, '香喷喷清洁官', 'Sparkle Wash'],
    ['bath_count', 15, 450, 20, '泡泡浴大师', 'Bubble Master'],
    ['brush_count', 3, 160, 8, '柔顺毛发护理', 'Silky Coat Care'],
    ['brush_count', 15, 420, 18, '专业宠物美容师', 'Master Groomer'],
    ['sleep_count', 3, 160, 8, '甜甜午睡时间', 'Cozy Naptime'],
    ['sleep_count', 12, 420, 18, '好梦守护者', 'Sweet Dream Keeper'],
    ['pet_stage_teen', 1, 350, 20, '小小成长里程碑', 'Teenage Bloom'],
    ['pet_stage_adult', 1, 700, 40, '闪耀成年典礼', 'All Grown Up!'],
    ['friendship_80', 1, 380, 20, '心意相通的伙伴', 'True Companions'],
    ['friendship_100', 1, 800, 45, '永恒最佳拍档', 'Soulmate Bond'],
    ['pet_click_count', 25, 220, 10, '摸摸头治愈师', 'Headpat Healer'],
    ['pet_click_count', 100, 620, 28, '爱的抱抱达人', 'Cuddle Champion']
  ];
  growthSpecs.forEach(([metric, target, coins, tokens, zh, en], i) => {
    quests.push({
      id: `q_growth_${i + 1}`,
      category: 'growth',
      title: { zh, en },
      description: {
        zh: `达成目标：${METRIC_LABELS[metric].zh} (${target})`,
        en: `Reach ${METRIC_LABELS[metric].en} (${target})`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 65,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 4. Collection Quests (15)
  const collSpecs: [QuestMetric, number, number, number][] = [
    ['pets_owned', 2, 260, 12],
    ['pets_owned', 5, 580, 25],
    ['pets_owned', 10, 1100, 45],
    ['pets_owned', 20, 2000, 80],
    ['foods_discovered', 5, 200, 10],
    ['foods_discovered', 15, 450, 20],
    ['foods_discovered', 30, 900, 40],
    ['fashion_discovered', 5, 240, 10],
    ['fashion_discovered', 15, 520, 22],
    ['fashion_discovered', 35, 1100, 45],
    ['furniture_discovered', 10, 280, 12],
    ['furniture_discovered', 25, 620, 28],
    ['furniture_discovered', 50, 1250, 55],
    ['room_themes_owned', 3, 450, 20],
    ['room_themes_owned', 6, 950, 45]
  ];
  collSpecs.forEach(([metric, target, coins, tokens], i) => {
    quests.push({
      id: `q_coll_${i + 1}`,
      category: 'collection',
      title: {
        zh: `收集：${METRIC_LABELS[metric].zh} ${target}`,
        en: `Collect: ${METRIC_LABELS[metric].en} ${target}`
      },
      description: {
        zh: `在图鉴中解锁至少 ${target} 项`,
        en: `Discover at least ${target} entries in your Collection Book`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 70,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 5. Furniture & Fashion Quests (15)
  const furnSpecs: [QuestMetric, number, number, number, string, string][] = [
    ['furniture_placed', 2, 160, 8, '初次室内布置', 'First Room Touch'],
    ['furniture_placed', 6, 260, 12, '温馨小窝改造', 'Cozy Makeover'],
    ['furniture_placed', 12, 420, 20, '家具搭配师', 'Interior Stylist'],
    ['furniture_placed', 25, 720, 32, '梦想空间大师', 'Dream Home Designer'],
    ['furniture_placed', 40, 1100, 45, '建筑美学大师', 'Master Decorator'],
    ['fashion_equipped', 1, 140, 6, '初次试穿新衣', 'First Outfit Try'],
    ['fashion_equipped', 5, 260, 12, '每日穿搭达人', 'Daily Stylist'],
    ['fashion_equipped', 15, 480, 22, '百变衣橱主人', 'Wardrobe Curator'],
    ['fashion_equipped', 30, 800, 35, '萌宠时尚总监', 'Pet Fashion Director'],
    ['shop_buys', 3, 180, 8, '开心采购日', 'Happy Shopping'],
    ['shop_buys', 10, 380, 16, '商店街常客', 'Boutique Regular'],
    ['shop_buys', 25, 750, 32, '商城VIP顾客', 'VIP Patron'],
    ['shop_buys', 50, 1300, 55, '精品屋大收藏家', 'Grand Shopper'],
    ['room_themes_owned', 2, 320, 15, '换个新心情壁纸', 'Fresh Wallpaper'],
    ['room_themes_owned', 4, 680, 30, '四季主题屋主', 'Seasonal Stylist']
  ];
  furnSpecs.forEach(([metric, target, coins, tokens, zh, en], i) => {
    quests.push({
      id: `q_furn_${i + 1}`,
      category: 'furniture',
      title: { zh, en },
      description: {
        zh: `${METRIC_LABELS[metric].zh} 达到 ${target} 次`,
        en: `Reach ${target} ${METRIC_LABELS[metric].en}`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 55,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 6. Mini-Game Quests (15)
  const gameSpecs: [QuestMetric, number, number, number][] = [
    ['minigame_played', 1, 140, 8],
    ['minigame_played', 3, 240, 12],
    ['minigame_played', 8, 420, 20],
    ['minigame_played', 15, 680, 30],
    ['minigame_played', 30, 1100, 45],
    ['minigame_wins', 1, 180, 10],
    ['minigame_wins', 3, 320, 16],
    ['minigame_wins', 6, 540, 24],
    ['minigame_wins', 12, 880, 38],
    ['minigame_wins', 25, 1400, 60],
    ['coins_earned', 500, 220, 10],
    ['coins_earned', 2000, 500, 22],
    ['coins_earned', 5000, 950, 40],
    ['coins_earned', 10000, 1600, 65],
    ['coins_earned', 25000, 2800, 100]
  ];
  gameSpecs.forEach(([metric, target, coins, tokens], i) => {
    quests.push({
      id: `q_game_${i + 1}`,
      category: 'minigame',
      title: {
        zh: `街机：${METRIC_LABELS[metric].zh} ${target}`,
        en: `Arcade: ${METRIC_LABELS[metric].en} ${target}`
      },
      description: {
        zh: `累计达成 ${METRIC_LABELS[metric].zh} ${target}`,
        en: `Reach ${target} ${METRIC_LABELS[metric].en}`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 60,
      icon: METRIC_LABELS[metric].icon
    });
  });

  // 7. Hidden & Event Discoveries (15) -> total 105 quests!
  const hiddenSpecs: [QuestMetric, number, number, number, string, string, string?][] = [
    ['photo_taken', 1, 200, 15, '秘密回忆：定格美好瞬间', 'Hidden: First Snapshot'],
    ['photo_taken', 5, 450, 25, '秘密回忆：房间摄影师', 'Hidden: Cozy Photographer'],
    ['photo_taken', 12, 850, 45, '秘密回忆：记忆相册馆长', 'Hidden: Memory Curator'],
    ['event_participated', 1, 250, 20, '节庆惊喜：开启第一场活动', 'Event: First Celebration'],
    ['event_participated', 3, 550, 35, '节庆惊喜：四季派对达人', 'Event: Festival Lover'],
    ['event_participated', 6, 1100, 60, '节庆惊喜：全季节庆典藏家', 'Event: All-Season Host'],
    ['pet_click_count', 50, 320, 15, '秘密发现：挠下巴发出呼噜声', 'Hidden: Secret Purr Spot'],
    ['play_count', 25, 520, 25, '秘密发现：深夜玩具狂欢', 'Hidden: Midnight Toy Party'],
    ['feed_count', 80, 960, 45, '秘密发现：大胃王美食评委', 'Hidden: Midnight Snack Critic'],
    ['furniture_placed', 15, 480, 22, '秘密发现：藏宝角落设计师', 'Hidden: Secret Nook Builder'],
    ['fashion_equipped', 20, 560, 28, '秘密发现：时尚封面模特', 'Hidden: Cover Star Stylist'],
    ['pets_owned', 3, 360, 18, '秘密发现：多宠大家庭', 'Hidden: Cozy Pet Trio'],
    ['pets_owned', 6, 720, 36, '秘密发现：毛茸茸乐园', 'Hidden: Fluffy Sanctuary'],
    ['sleep_count', 8, 340, 18, '秘密发现：睡颜小天使', 'Hidden: Peaceful Slumber'],
    ['brush_count', 8, 340, 18, '秘密发现：蓬松棉花糖魔法', 'Hidden: Ultra-Fluff Magic']
  ];
  hiddenSpecs.forEach(([metric, target, coins, tokens, zh, en, eventId], i) => {
    quests.push({
      id: `q_hidden_${i + 1}`,
      category: 'hidden',
      title: { zh, en },
      description: {
        zh: `完成隐藏探索条件 (${target})`,
        en: `Uncover secret milestone (${target})`
      },
      metric,
      target,
      rewardCoins: coins,
      rewardTokens: tokens,
      rewardExp: 90,
      icon: METRIC_LABELS[metric].icon,
      eventId
    });
  });

  return quests;
}

export const QUEST_DEFS: QuestDef[] = generateQuests();

function generateAchievements(): AchievementDef[] {
  const list: AchievementDef[] = [];
  const specs: [string, string, QuestMetric, number, number, number, string][] = [
    ['初遇小伙伴', 'First Friend', 'pets_owned', 1, 100, 5, '#ff85b8'],
    ['双倍可爱', 'Double Cuteness', 'pets_owned', 2, 220, 10, '#ff85b8'],
    ['小小动物园', 'Mini Sanctuary', 'pets_owned', 4, 420, 18, '#ff85b8'],
    ['温暖大家庭', 'Cozy Pet Family', 'pets_owned', 8, 800, 30, '#ffd84d'],
    ['毛绒收藏家', 'Fluffy Collector', 'pets_owned', 15, 1500, 50, '#ffd84d'],
    ['传奇保育员', 'Master Caretaker', 'pets_owned', 25, 2500, 80, '#a878ff'],
    ['全图鉴守护者', 'Pet Sanctuary Legend', 'pets_owned', 36, 5000, 150, '#ffd84d'],

    ['第一口美味', 'First Meal', 'feed_count', 1, 80, 4, '#ff9c59'],
    ['按时吃饭', 'Mealtime Routine', 'feed_count', 5, 160, 8, '#ff9c59'],
    ['贴心小厨神', 'Cozy Home Chef', 'feed_count', 15, 340, 14, '#ff9c59'],
    ['美食大管家', 'Gourmet Butler', 'feed_count', 35, 620, 24, '#ffd84d'],
    ['五星甜品师', 'Master Patissier', 'feed_count', 75, 1100, 40, '#ffd84d'],
    ['百顿盛宴', 'Hundred Feasts', 'feed_count', 100, 1600, 55, '#a878ff'],

    ['欢乐第一步', 'First Playtime', 'play_count', 1, 80, 4, '#6ad4ff'],
    ['球球追逐者', 'Toy Chaser', 'play_count', 5, 160, 8, '#6ad4ff'],
    ['房间运动会', 'Living Room Games', 'play_count', 15, 340, 14, '#6ad4ff'],
    ['无限快乐源泉', 'Joyful Spirit', 'play_count', 35, 640, 24, '#ffd84d'],
    ['最佳玩伴', 'Ultimate Playmate', 'play_count', 80, 1200, 45, '#a878ff'],

    ['爱干净宝宝', 'Squeaky Clean', 'bath_count', 1, 90, 4, '#5ec8ff'],
    ['泡泡魔法师', 'Bubble Wizard', 'bath_count', 5, 220, 10, '#5ec8ff'],
    ['温泉小达人', 'Spa Day Master', 'bath_count', 15, 480, 20, '#ffd84d'],
    ['闪亮洁净王', 'Sparkle Sovereign', 'bath_count', 30, 880, 35, '#a878ff'],

    ['顺毛初体验', 'Gentle Brush', 'brush_count', 1, 90, 4, '#b894ff'],
    ['蓬松云朵团', 'Cloud Fluffer', 'brush_count', 8, 280, 12, '#b894ff'],
    ['皇家美容师', 'Royal Groomer', 'brush_count', 25, 680, 28, '#ffd84d'],

    ['甜蜜好梦', 'Sweet Slumber', 'sleep_count', 1, 90, 4, '#8e78ff'],
    ['安眠守护星', 'Lullaby Guardian', 'sleep_count', 8, 280, 12, '#8e78ff'],
    ['梦乡建筑师', 'Dreamland Keeper', 'sleep_count', 25, 680, 28, '#ffd84d'],

    ['心意连结', 'Warm Greeting', 'pet_click_count', 5, 100, 5, '#ff6b9e'],
    ['贴贴小天使', 'Affectionate Friend', 'pet_click_count', 25, 260, 12, '#ff6b9e'],
    ['治愈系抚摸', 'Healing Touch', 'pet_click_count', 75, 580, 24, '#ffd84d'],
    ['永远的好朋友', 'Best Friends Forever', 'pet_click_count', 150, 1100, 45, '#a878ff'],

    ['青涩成长', 'Growing Strong', 'pet_stage_teen', 1, 300, 15, '#72d668'],
    ['华丽蜕变', 'All Grown Up', 'pet_stage_adult', 1, 650, 30, '#ffd84d'],
    ['知心挚友', 'Heartfelt Bond', 'friendship_80', 1, 350, 18, '#ff75a8'],
    ['满分羁绊', 'Unbreakable Bond', 'friendship_100', 1, 900, 45, '#ff4d88'],

    ['小小布置家', 'Room Rookie', 'furniture_placed', 3, 150, 6, '#f5b84c'],
    ['温馨设计师', 'Room Designer', 'furniture_placed', 10, 360, 16, '#f5b84c'],
    ['筑梦空间师', 'Dream Architect', 'furniture_placed', 25, 760, 32, '#ffd84d'],
    ['室内装潢传奇', 'Master Interior Pro', 'furniture_placed', 50, 1400, 55, '#a878ff'],

    ['时尚新秀', 'Fashion Novice', 'fashion_equipped', 2, 140, 6, '#e078ff'],
    ['百变小模特', 'Runway Cutie', 'fashion_equipped', 10, 380, 16, '#e078ff'],
    ['潮流穿搭师', 'Fashion Expert', 'fashion_equipped', 25, 780, 32, '#ffd84d'],
    ['衣橱收集狂', 'Closet Collector', 'fashion_discovered', 20, 650, 25, '#e078ff'],
    ['高定收藏家', 'Haute Couture', 'fashion_discovered', 50, 1500, 60, '#a878ff'],

    ['街机新玩家', 'Arcade Rookie', 'minigame_played', 1, 120, 6, '#57c7ff'],
    ['游戏厅常客', 'Arcade Regular', 'minigame_played', 10, 360, 16, '#57c7ff'],
    ['像素游戏狂', 'Pixel Gamer', 'minigame_played', 25, 720, 30, '#ffd84d'],
    ['街机传奇大师', 'Mini-game Champion', 'minigame_wins', 10, 680, 30, '#ffd84d'],
    ['不败神手', 'Unstoppable Winner', 'minigame_wins', 30, 1500, 65, '#a878ff'],

    ['第一桶金币', 'First Savings', 'coins_earned', 500, 150, 6, '#ffd44d'],
    ['小小储蓄罐', 'Piggy Bank', 'coins_earned', 2500, 420, 18, '#ffd44d'],
    ['黄金小富翁', 'Coin Tycoon', 'coins_earned', 8000, 950, 40, '#ffd84d'],
    ['星光大富豪', 'Grand Merchant', 'coins_earned', 20000, 2000, 80, '#a878ff'],

    ['美食猎人', 'Food Explorer', 'foods_discovered', 10, 280, 12, '#ff8f59'],
    ['全味觉大师', 'Master Collector: Food', 'foods_discovered', 30, 820, 35, '#ffd84d'],
    ['家具鉴赏家', 'Decor Connoisseur', 'furniture_discovered', 20, 460, 20, '#8ec7ff'],
    ['百件家具殿堂', 'Master Collector: Decor', 'furniture_discovered', 60, 1500, 60, '#a878ff'],
    ['主题屋主', 'Theme Explorer', 'room_themes_owned', 3, 420, 18, '#b88fe6'],
    ['全主题豪宅', 'Theme Collector', 'room_themes_owned', 8, 1200, 50, '#ffd84d'],

    ['初拍拍立得', 'First Snapshot', 'photo_taken', 1, 160, 10, '#ff85b8'],
    ['萌宠摄影师', 'Pet Photographer', 'photo_taken', 5, 420, 22, '#ff85b8'],
    ['时光典藏家', 'Memory Keeper', 'photo_taken', 15, 950, 45, '#ffd84d'],
    ['节日庆典星', 'Festival Star', 'event_participated', 3, 550, 28, '#ff6b9e']
  ];

  specs.forEach(([zh, en, metric, target, rewardCoins, rewardTokens, badgeColor], i) => {
    list.push({
      id: `ach_${i + 1}`,
      title: { zh, en },
      description: {
        zh: `${METRIC_LABELS[metric].zh} 达到 ${target}`,
        en: `Reach ${target} ${METRIC_LABELS[metric].en}`
      },
      metric,
      target,
      rewardCoins,
      rewardTokens,
      badgeColor,
      icon: METRIC_LABELS[metric].icon
    });
  });

  return list;
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = generateAchievements();
