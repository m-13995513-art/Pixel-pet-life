import { FoodItem } from '../types/game';

export const FOOD_ITEMS: FoodItem[] = [
  // === MEALS (10) ===
  {
    id: 'food_salmon_bento',
    category: 'meal',
    name: { zh: '三文鱼便当', en: 'Salmon Bento' },
    description: { zh: '营养均衡的精致三文鱼饭盒，恢复大量饥饿与心情。', en: 'Balanced grilled salmon bento box. Great hunger & mood boost.' },
    price: 85,
    rarity: 'uncommon',
    effects: { hunger: 36, happiness: 14, energy: 8, health: 10, friendship: 6, exp: 26 },
    colors: ['#ff8866', '#ffffff', '#6ac46a'],
    shape: 'bento'
  },
  {
    id: 'food_chicken_bowl',
    category: 'meal',
    name: { zh: '香嫩鸡肉碗', en: 'Tender Chicken Bowl' },
    description: { zh: '暖呼呼的鸡肉饭，宠物日常最喜欢的正餐。', en: 'Warm, hearty chicken bowl loved as a staple daily meal.' },
    price: 45,
    rarity: 'common',
    effects: { hunger: 28, happiness: 8, energy: 6, health: 6, friendship: 4, exp: 18 },
    colors: ['#e89c56', '#fff5e0', '#5a4273'],
    shape: 'bowl'
  },
  {
    id: 'food_tuna_can',
    category: 'meal',
    name: { zh: '金枪鱼罐头', en: 'Tuna Feast Tin' },
    description: { zh: '鲜美多汁的深海金枪鱼罐头。', en: 'Savory ocean tuna feast packed with protein.' },
    price: 50,
    rarity: 'common',
    effects: { hunger: 30, happiness: 10, energy: 5, health: 6, friendship: 4, exp: 18 },
    colors: ['#5fb3e8', '#f5a18e', '#dce6f2'],
    shape: 'bowl'
  },
  {
    id: 'food_baked_fish',
    category: 'meal',
    name: { zh: '炭烤小青鱼', en: 'Chargrilled Fish' },
    description: { zh: '外酥里嫩的小鱼干，猫咪与海鸟的最爱。', en: 'Crispy grilled fish—a classic favorite for cats and seabirds.' },
    price: 55,
    rarity: 'common',
    effects: { hunger: 26, happiness: 12, energy: 6, health: 5, friendship: 5, exp: 20 },
    colors: ['#639cd9', '#ffd185', '#425978'],
    shape: 'fish'
  },
  {
    id: 'food_beef_bone',
    category: 'meal',
    name: { zh: '酱香牛骨餐', en: 'Savory Beef Bone' },
    description: { zh: '大块耐嚼的美味肉骨头，狗狗咬得停不下来。', en: 'Hearty roasted beef bone that keeps pups smiling for hours.' },
    price: 60,
    rarity: 'common',
    effects: { hunger: 32, happiness: 14, energy: 8, health: 5, friendship: 5, exp: 20 },
    colors: ['#b55d3d', '#fff3dc', '#7d3421'],
    shape: 'meat'
  },
  {
    id: 'food_rice_ball',
    category: 'meal',
    name: { zh: '海苔饭团', en: 'Seaweed Onigiri' },
    description: { zh: '三角形的软糯饭团，包裹着咸香内馅。', en: 'Fluffy triangle rice ball wrapped in crisp roasted nori.' },
    price: 35,
    rarity: 'common',
    effects: { hunger: 22, happiness: 7, energy: 6, health: 4, friendship: 3, exp: 14 },
    colors: ['#ffffff', '#2e4738', '#ff9e7d'],
    shape: 'bento'
  },
  {
    id: 'food_shrimp_tempura',
    category: 'meal',
    name: { zh: '酥脆天妇罗虾', en: 'Crispy Tempura' },
    description: { zh: '金黄酥脆的炸虾套餐。', en: 'Golden crispy shrimp platter with dipping glaze.' },
    price: 95,
    rarity: 'rare',
    effects: { hunger: 34, happiness: 18, energy: 10, health: 5, friendship: 7, exp: 28 },
    colors: ['#ffd05b', '#ff7759', '#f7f0e6'],
    shape: 'meat'
  },
  {
    id: 'food_lamb_stew',
    category: 'meal',
    name: { zh: '奶油炖小羊排', en: 'Creamy Stew' },
    description: { zh: '浓郁顺滑的炖肉汤，特别适合夜晚加餐。', en: 'Rich velvety stew perfect for a cozy evening supper.' },
    price: 90,
    rarity: 'uncommon',
    effects: { hunger: 38, happiness: 14, energy: 12, health: 8, friendship: 6, exp: 26 },
    colors: ['#d97b48', '#fff0c2', '#824d34'],
    shape: 'soup'
  },
  {
    id: 'food_bamboo_bun',
    category: 'meal',
    name: { zh: '鲜笋蒸包', en: 'Bamboo Steamer Bun' },
    description: { zh: '热气腾腾的白胖包子，熊猫最爱的竹笋馅。', en: 'Steaming fluffy bun stuffed with tender bamboo shoots.' },
    price: 65,
    rarity: 'uncommon',
    effects: { hunger: 30, happiness: 12, energy: 8, health: 8, friendship: 5, exp: 22 },
    colors: ['#ffffff', '#84d468', '#d9a466'],
    shape: 'bento'
  },
  {
    id: 'food_meatball_skewer',
    category: 'meal',
    name: { zh: '照烧肉丸串', en: 'Teriyaki Skewers' },
    description: { zh: '甜咸照烧酱刷满的三颗多汁肉丸。', en: 'Three glazed savory meatballs on a neat wooden skewer.' },
    price: 70,
    rarity: 'common',
    effects: { hunger: 28, happiness: 15, energy: 7, health: 4, friendship: 5, exp: 22 },
    colors: ['#a84a2d', '#f5b042', '#5c2c1d'],
    shape: 'meat'
  },

  // === SNACKS & SWEETS (12) ===
  {
    id: 'food_fish_cookie',
    category: 'snack',
    name: { zh: '小鱼饼干', en: 'Fish Biscuit' },
    description: { zh: '小巧酥脆的小鱼造型饼干。', en: 'Crunchy golden biscuit shaped like a cheerful little fish.' },
    price: 25,
    rarity: 'common',
    effects: { hunger: 12, happiness: 12, energy: 4, health: 2, friendship: 5, exp: 12 },
    colors: ['#f7bd52', '#d4822a', '#fff3c4'],
    shape: 'cookie'
  },
  {
    id: 'food_cheese_puff',
    category: 'snack',
    name: { zh: '芝士泡芙', en: 'Cheese Puff' },
    description: { zh: '咬一口爆浆的奶香小泡芙。', en: 'Airy golden pastry filled with velvety sweet cheese cream.' },
    price: 40,
    rarity: 'common',
    effects: { hunger: 14, happiness: 16, energy: 6, health: 1, friendship: 5, exp: 14 },
    colors: ['#ffd866', '#fff8db', '#d9932b'],
    shape: 'cookie'
  },
  {
    id: 'food_taiyaki',
    category: 'snack',
    name: { zh: '红豆鲷鱼烧', en: 'Red Bean Taiyaki' },
    description: { zh: '刚出锅的鲷鱼烧，里面是甜而不腻的红豆沙。', en: 'Warm fish-shaped waffle filled with sweet red bean paste.' },
    price: 55,
    rarity: 'uncommon',
    effects: { hunger: 18, happiness: 18, energy: 8, health: 2, friendship: 6, exp: 18 },
    colors: ['#e69d45', '#a6423a', '#ffe3a8'],
    shape: 'fish'
  },
  {
    id: 'food_strawberry_shortcake',
    category: 'snack',
    name: { zh: '草莓奶油蛋糕', en: 'Strawberry Cake' },
    description: { zh: '顶着大颗鲜草莓的柔软鲜奶油蛋糕。', en: 'Fluffy sponge cake crowned with a bright glazed strawberry.' },
    price: 85,
    rarity: 'rare',
    effects: { hunger: 20, happiness: 26, energy: 10, health: 3, friendship: 8, exp: 25 },
    colors: ['#fff7fa', '#ff547a', '#f7c588'],
    shape: 'cake'
  },
  {
    id: 'food_matcha_cake',
    category: 'snack',
    name: { zh: '抹茶瑞士卷', en: 'Matcha Swiss Roll' },
    description: { zh: '茶香与奶香完美融合的松软蛋糕卷。', en: 'Delicate green tea sponge rolled around light whipped cream.' },
    price: 75,
    rarity: 'uncommon',
    effects: { hunger: 18, happiness: 22, energy: 8, health: 4, friendship: 7, exp: 22 },
    colors: ['#74bd62', '#fff9eb', '#4d8c3e'],
    shape: 'cake'
  },
  {
    id: 'food_milk_pudding',
    category: 'snack',
    name: { zh: '焦糖牛奶布丁', en: 'Caramel Pudding' },
    description: { zh: '滑溜溜的布丁，连布偶猫都要舔碗底。', en: 'Silky custard pudding topped with golden caramel glaze.' },
    price: 60,
    rarity: 'common',
    effects: { hunger: 16, happiness: 20, energy: 6, health: 4, friendship: 7, exp: 18 },
    colors: ['#fff3b8', '#a65726', '#ffffff'],
    shape: 'cake'
  },
  {
    id: 'food_honey_toast',
    category: 'snack',
    name: { zh: '厚切蜂蜜吐司', en: 'Honey Brick Toast' },
    description: { zh: '淋着金色蜂蜜和黄油块的香脆吐司。', en: 'Toasted golden bread drizzled with clover honey and butter.' },
    price: 55,
    rarity: 'common',
    effects: { hunger: 20, happiness: 16, energy: 8, health: 2, friendship: 5, exp: 18 },
    colors: ['#f5b853', '#fff5d1', '#b56c24'],
    shape: 'cake'
  },
  {
    id: 'food_peanut_biscuit',
    category: 'snack',
    name: { zh: '花生小曲奇', en: 'Peanut Biscuit' },
    description: { zh: '宠物友好配方无糖花生曲奇。', en: 'Pet-safe crunchy peanut butter cookies baked fresh.' },
    price: 30,
    rarity: 'common',
    effects: { hunger: 14, happiness: 12, energy: 6, health: 3, friendship: 4, exp: 12 },
    colors: ['#d49553', '#8c5323', '#f7cf9c'],
    shape: 'cookie'
  },
  {
    id: 'food_blueberry_muffin',
    category: 'snack',
    name: { zh: '爆浆蓝莓松饼', en: 'Blueberry Muffin' },
    description: { zh: '嵌满酸甜蓝莓果粒的香软麦芬。', en: 'Soft golden muffin bursting with sweet wild blueberries.' },
    price: 60,
    rarity: 'uncommon',
    effects: { hunger: 18, happiness: 18, energy: 8, health: 4, friendship: 6, exp: 18 },
    colors: ['#e0a65a', '#625ee8', '#fff2c9'],
    shape: 'cake'
  },
  {
    id: 'food_choco_donut',
    category: 'snack',
    name: { zh: '可可彩糖甜甜圈', en: 'Cocoa Sprinkles Donut' },
    description: { zh: '宠物专用角豆糖霜甜甜圈，安全又美味。', en: 'Pet-safe carob glazed donut topped with rainbow sprinkles.' },
    price: 65,
    rarity: 'uncommon',
    effects: { hunger: 16, happiness: 22, energy: 10, health: 2, friendship: 6, exp: 20 },
    colors: ['#8a523c', '#f2ba77', '#ff70a6'],
    shape: 'cookie'
  },
  {
    id: 'food_honey_pancake',
    category: 'snack',
    name: { zh: '三层蜂蜜松饼', en: 'Honey Pancake Stack' },
    description: { zh: '金黄厚松饼叠了整整三层！', en: 'Three fluffy pancakes stacked high with maple syrup.' },
    price: 75,
    rarity: 'uncommon',
    effects: { hunger: 24, happiness: 20, energy: 10, health: 3, friendship: 6, exp: 22 },
    colors: ['#f5b44c', '#fff3bd', '#b8681f'],
    shape: 'cake'
  },
  {
    id: 'food_ice_cream_cone',
    category: 'snack',
    name: { zh: '双球甜筒冰淇淋', en: 'Double Scoop Cone' },
    description: { zh: '香草与草莓双球冰淇淋，清爽又快乐。', en: 'Vanilla and berry ice cream scoops on a crisp waffle cone.' },
    price: 65,
    rarity: 'uncommon',
    effects: { hunger: 12, happiness: 24, energy: 8, health: 1, friendship: 7, exp: 20 },
    colors: ['#ff88b0', '#fff8e0', '#d99852'],
    shape: 'icecream'
  },

  // === DRINKS (8) ===
  {
    id: 'food_warm_milk',
    category: 'drink',
    name: { zh: '温热鲜奶杯', en: 'Warm Milk Cup' },
    description: { zh: '睡前喝一杯暖牛奶，精力与心情都会变好。', en: 'Soothing warm milk cup for cozy evenings and sweet naps.' },
    price: 30,
    rarity: 'common',
    effects: { hunger: 10, happiness: 12, energy: 14, health: 6, friendship: 5, exp: 14 },
    colors: ['#ffffff', '#8ec7ff', '#e0f0ff'],
    shape: 'drink'
  },
  {
    id: 'food_milk_tea',
    category: 'drink',
    name: { zh: '波霸奶茶', en: 'Boba Milk Tea' },
    description: { zh: 'Q弹黑糖波霸配香浓鲜奶茶。', en: 'Sweet creamy milk tea with chewy brown sugar pearls.' },
    price: 65,
    rarity: 'uncommon',
    effects: { hunger: 12, happiness: 22, energy: 14, health: 1, friendship: 6, exp: 18 },
    colors: ['#e8b680', '#4a2b20', '#ff80ab'],
    shape: 'drink'
  },
  {
    id: 'food_berry_juice',
    category: 'drink',
    name: { zh: '鲜榨莓果饮', en: 'Berry Smoothie' },
    description: { zh: '富含维生素的草莓覆盆子果昔。', en: 'Vitamin-rich strawberry & raspberry blended smoothie.' },
    price: 50,
    rarity: 'common',
    effects: { hunger: 10, happiness: 14, energy: 12, health: 10, friendship: 5, exp: 16 },
    colors: ['#ff5e8c', '#ffe3ec', '#76d468'],
    shape: 'drink'
  },
  {
    id: 'food_lavender_tea',
    category: 'drink',
    name: { zh: '薰衣草晚安茶', en: 'Lavender Tea' },
    description: { zh: '散发宁静花香的紫罗兰色花茶，抚平焦躁。', en: 'Calming violet blossom tea that restores peace and energy.' },
    price: 70,
    rarity: 'rare',
    effects: { hunger: 6, happiness: 18, energy: 22, health: 12, friendship: 7, exp: 22 },
    colors: ['#b58cff', '#ffffff', '#6d47ab'],
    shape: 'drink'
  },
  {
    id: 'food_hot_cocoa',
    category: 'drink',
    name: { zh: '棉花糖热可可', en: 'Marshmallow Cocoa' },
    description: { zh: '飘着两颗软棉花糖的热呼呼可可杯。', en: 'Steaming cup of sweet cocoa topped with fluffy marshmallows.' },
    price: 55,
    rarity: 'common',
    effects: { hunger: 12, happiness: 18, energy: 14, health: 4, friendship: 6, exp: 18 },
    colors: ['#8c4d32', '#ffffff', '#ff829e'],
    shape: 'drink'
  },
  {
    id: 'food_pup_cup',
    category: 'drink',
    name: { zh: '鲜奶泡芙杯', en: 'Whipped Pup Cup' },
    description: { zh: '满满一纸杯绵密轻盈的动物鲜奶沫。', en: 'A joyful little cup heaped with light whipped cream.' },
    price: 35,
    rarity: 'common',
    effects: { hunger: 8, happiness: 18, energy: 6, health: 2, friendship: 6, exp: 14 },
    colors: ['#ffffff', '#ff9eb8', '#90d0ff'],
    shape: 'icecream'
  },
  {
    id: 'food_yogurt',
    category: 'drink',
    name: { zh: '蜂蜜酸奶杯', en: 'Honey Yogurt Cup' },
    description: { zh: '帮助肠胃健康又酸甜可口的原味酸奶。', en: 'Probiotic creamy yogurt swirled with golden honey.' },
    price: 45,
    rarity: 'common',
    effects: { hunger: 14, happiness: 10, energy: 8, health: 14, friendship: 4, exp: 16 },
    colors: ['#fff9f0', '#ffd452', '#8ac4ff'],
    shape: 'drink'
  },
  {
    id: 'food_corn_soup',
    category: 'drink',
    name: { zh: '奶油玉米浓汤', en: 'Sweet Corn Soup' },
    description: { zh: '金黄浓稠的甜玉米汤，喝一口全身暖洋洋。', en: 'Golden velvety sweet corn chowder in a ceramic mug.' },
    price: 50,
    rarity: 'common',
    effects: { hunger: 20, happiness: 14, energy: 12, health: 8, friendship: 5, exp: 18 },
    colors: ['#ffe059', '#ffffff', '#e08b36'],
    shape: 'soup'
  },

  // === HEALTHY & NATURAL (8) ===
  {
    id: 'food_fresh_carrot',
    category: 'healthy',
    name: { zh: '脆甜红萝卜', en: 'Crunchy Carrot' },
    description: { zh: '刚从花园采摘的新鲜胡萝卜，对眼睛超好。', en: 'Freshly harvested garden carrot packed with crunch.' },
    price: 20,
    rarity: 'common',
    effects: { hunger: 14, happiness: 8, energy: 6, health: 12, friendship: 3, exp: 12 },
    colors: ['#ff7d38', '#68cf59', '#ffad5e'],
    shape: 'fruit'
  },
  {
    id: 'food_apple_slices',
    category: 'healthy',
    name: { zh: '蜜脆苹果片', en: 'Honeycrisp Apples' },
    description: { zh: '切成小兔耳朵形状的脆甜红苹果。', en: 'Crisp red apple wedges carved into cute bunny ears.' },
    price: 25,
    rarity: 'common',
    effects: { hunger: 14, happiness: 10, energy: 8, health: 14, friendship: 4, exp: 14 },
    colors: ['#ff545e', '#fff7db', '#6fd459'],
    shape: 'fruit'
  },
  {
    id: 'food_clover_salad',
    category: 'healthy',
    name: { zh: '三叶草鲜蔬碗', en: 'Clover Salad Bowl' },
    description: { zh: '脆嫩生菜配四叶草嫩芽的清爽沙拉。', en: 'Crisp garden greens tossed with lucky clover sprouts.' },
    price: 35,
    rarity: 'common',
    effects: { hunger: 18, happiness: 8, energy: 8, health: 18, friendship: 4, exp: 15 },
    colors: ['#63cc5e', '#a8f07d', '#fff0c4'],
    shape: 'bowl'
  },
  {
    id: 'food_sweet_potato',
    category: 'healthy',
    name: { zh: '烤蜜薯', en: 'Roasted Sweet Potato' },
    description: { zh: '流着糖汁的热烤紫皮红薯。', en: 'Caramelized roasted sweet potato—warm, sweet, and wholesome.' },
    price: 38,
    rarity: 'common',
    effects: { hunger: 22, happiness: 14, energy: 10, health: 10, friendship: 5, exp: 16 },
    colors: ['#a84676', '#ffbe47', '#fff2b2'],
    shape: 'fruit'
  },
  {
    id: 'food_sunflower_seeds',
    category: 'healthy',
    name: { zh: '脆香葵花籽', en: 'Sunflower Seeds' },
    description: { zh: '粒粒饱满的原味葵瓜子。', en: 'Plump striped sunflower seeds for chirpy snackers.' },
    price: 20,
    rarity: 'common',
    effects: { hunger: 12, happiness: 10, energy: 8, health: 8, friendship: 4, exp: 12 },
    colors: ['#4a4259', '#e6e0f0', '#ffd052'],
    shape: 'cookie'
  },
  {
    id: 'food_millet_bar',
    category: 'healthy',
    name: { zh: '黄金谷物棒', en: 'Golden Millet Spray' },
    description: { zh: '金灿灿的小米穗，小鸟们能啄上一整天。', en: 'Sun-ripened golden millet spray birds adore nibbling.' },
    price: 28,
    rarity: 'common',
    effects: { hunger: 16, happiness: 14, energy: 8, health: 10, friendship: 5, exp: 14 },
    colors: ['#ffcf4a', '#a67b2e', '#fff5b0'],
    shape: 'fruit'
  },
  {
    id: 'food_bread_crumb',
    category: 'healthy',
    name: { zh: '全麦小面包', en: 'Wholegrain Roll' },
    description: { zh: '松软喷香的麦香小餐包。', en: 'Soft, fragrant wholegrain roll fresh from the bakery.' },
    price: 25,
    rarity: 'common',
    effects: { hunger: 18, happiness: 8, energy: 8, health: 6, friendship: 3, exp: 12 },
    colors: ['#d68f49', '#fff1cf', '#a66226'],
    shape: 'cookie'
  },
  {
    id: 'food_carrot_cake',
    category: 'healthy',
    name: { zh: '肉桂胡萝卜蛋糕', en: 'Carrot Spice Cake' },
    description: { zh: '健康胡萝卜泥烘烤而成的香甜小蛋糕。', en: 'Wholesome spiced carrot cake with cream cheese frosting.' },
    price: 68,
    rarity: 'uncommon',
    effects: { hunger: 22, happiness: 18, energy: 10, health: 12, friendship: 6, exp: 20 },
    colors: ['#f58c42', '#fff9eb', '#69cf59'],
    shape: 'cake'
  },

  // === GOURMET & SPECIAL (7) ===
  {
    id: 'food_cream_tart',
    category: 'gourmet',
    name: { zh: '法式水果挞', en: 'Fruit Cream Tart' },
    description: { zh: '摆满蓝莓与蜜桃的酥脆蛋挞。', en: 'Crisp butter tart filled with vanilla custard and berries.' },
    price: 110,
    rarity: 'rare',
    effects: { hunger: 24, happiness: 28, energy: 12, health: 8, friendship: 9, exp: 30 },
    colors: ['#ffd56b', '#ff6384', '#636bff'],
    shape: 'cake'
  },
  {
    id: 'food_berry_parfait',
    category: 'gourmet',
    name: { zh: '梦幻草莓芭菲', en: 'Dream Berry Parfait' },
    description: { zh: '高脚玻璃杯装满奶油、玉米片和莓果的豪华甜品。', en: 'Tall glass parfait layered with cream, berries, and wafer.' },
    price: 120,
    rarity: 'rare',
    effects: { hunger: 20, happiness: 32, energy: 14, health: 6, friendship: 10, exp: 32 },
    colors: ['#ff6699', '#fff7fc', '#b0e0ff'],
    shape: 'icecream'
  },
  {
    id: 'food_macaron',
    category: 'gourmet',
    name: { zh: '三色马卡龙礼盒', en: 'Pastel Macaron Trio' },
    description: { zh: '少女心爆棚的三色马卡龙，一口一个幸福感。', en: 'Three crisp pastel macarons with silky ganache filling.' },
    price: 130,
    rarity: 'rare',
    effects: { hunger: 16, happiness: 34, energy: 14, health: 5, friendship: 10, exp: 32 },
    colors: ['#ff9ec4', '#8ce8ff', '#ffe27a'],
    shape: 'cookie'
  },
  {
    id: 'food_chestnut_tart',
    category: 'gourmet',
    name: { zh: '秋日栗子蒙布朗', en: 'Chestnut Mont Blanc' },
    description: { zh: '绵密栗子泥丝丝缠绕的秋季限定甜点。', en: 'Velvety roasted chestnut ribbons spun over crisp pastry.' },
    price: 115,
    rarity: 'rare',
    effects: { hunger: 22, happiness: 26, energy: 14, health: 8, friendship: 9, exp: 30 },
    colors: ['#a8744c', '#fff0d6', '#613c24'],
    shape: 'cake'
  },
  {
    id: 'food_moon_cake',
    category: 'special',
    name: { zh: '流心月饼', en: 'Golden Mooncake' },
    description: { zh: '印着花纹的金黄月饼，象征团圆与思念。', en: 'Stamped golden mooncake with silky custard center.' },
    price: 150,
    rarity: 'epic',
    effects: { hunger: 32, happiness: 30, energy: 18, health: 12, friendship: 12, exp: 40 },
    colors: ['#f5b038', '#ffe787', '#9c521c'],
    shape: 'cookie'
  },
  {
    id: 'food_star_candy',
    category: 'special',
    name: { zh: '星愿金平糖', en: 'Starwish Konpeito' },
    description: { zh: '像流星碎片一样闪烁微光的梦幻糖果！', en: 'Crystalline star-shaped sugar drops infused with cozy stardust.' },
    price: 180,
    rarity: 'epic',
    effects: { hunger: 15, happiness: 40, energy: 25, health: 15, friendship: 15, exp: 50 },
    colors: ['#ffe45c', '#ff85d4', '#7de8ff'],
    shape: 'fruit'
  },
  {
    id: 'food_golden_peach',
    category: 'special',
    name: { zh: '仙桃灵果', en: 'Celestial Peach' },
    description: { zh: '传说中的金色桃子，吃下后精力充沛、健康满格！', en: 'Legendary golden peach that restores vitality, health, and joy!' },
    price: 260,
    rarity: 'legendary',
    effects: { hunger: 50, happiness: 45, energy: 45, health: 50, friendship: 18, exp: 75 },
    colors: ['#ff8fb8', '#ffd859', '#6fd665'],
    shape: 'fruit'
  },
  {
    id: 'food_rainbow_tart',
    category: 'special',
    name: { zh: '彩虹许愿派', en: 'Rainbow Wish Tart' },
    description: { zh: '七色果酱交织而成的奇迹甜点，带来巨额成长经验。', en: 'Seven-layered rainbow fruit tart granting joyful growth EXP.' },
    price: 240,
    rarity: 'legendary',
    effects: { hunger: 40, happiness: 50, energy: 30, health: 30, friendship: 20, exp: 80 },
    colors: ['#ff6b8b', '#ffe057', '#6be0ff'],
    shape: 'cake'
  },
  {
    id: 'food_sakura_mochi',
    category: 'special',
    name: { zh: '樱饼大福', en: 'Sakura Mochi' },
    description: { zh: '裹着盐渍樱叶的粉色糯米团子，春天最温柔的味道。', en: 'Soft pink mochi wrapped in a fragrant cherry blossom leaf.' },
    price: 140,
    rarity: 'epic',
    effects: { hunger: 25, happiness: 32, energy: 16, health: 12, friendship: 12, exp: 38 },
    colors: ['#ffa6c9', '#66b85c', '#ffffff'],
    shape: 'cake'
  },
  {
    id: 'food_spice_cookie',
    category: 'special',
    name: { zh: '姜饼小人', en: 'Gingerbread Buddy' },
    description: { zh: '戴着糖霜领结的暖心姜饼人，节日最受欢迎的零食。', en: 'Smiling spiced gingerbread cookie with festive icing.' },
    price: 120,
    rarity: 'rare',
    effects: { hunger: 20, happiness: 28, energy: 15, health: 10, friendship: 10, exp: 30 },
    colors: ['#b86b35', '#ffffff', '#ff4d6d'],
    shape: 'cookie'
  }
];

export const FOOD_MAP: Record<string, FoodItem> = Object.fromEntries(
  FOOD_ITEMS.map((f) => [f.id, f])
);
