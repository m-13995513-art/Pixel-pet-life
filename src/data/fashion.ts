import { ClothingCategory, ClothingItem, PetRarity } from '../types/game';

interface RawClothingSeed {
  id: string;
  cat: ClothingCategory;
  zh: string;
  en: string;
  descZh: string;
  descEn: string;
  price: number;
  rarity: PetRarity;
  colors: [string, string, string];
  styleTag: string;
}

const SEEDS: RawClothingSeed[] = [
  // === HATS (16) ===
  { id: 'hat_beret_plum', cat: 'hat', zh: '紫葡萄贝雷帽', en: 'Plum Beret', descZh: '文艺又优雅的软呢贝雷帽。', descEn: 'Cozy felt beret in soft plum.', price: 180, rarity: 'common', colors: ['#8a5eb8', '#b88fe6', '#ffd452'], styleTag: 'beret' },
  { id: 'hat_straw_sun', cat: 'hat', zh: '夏日草帽', en: 'Sunny Straw Hat', descZh: '系着红丝带的度假小草帽。', descEn: 'Woven sun hat with a crimson ribbon.', price: 160, rarity: 'common', colors: ['#f5d278', '#d49d3b', '#ff5978'], styleTag: 'sunhat' },
  { id: 'hat_crown_gold', cat: 'hat', zh: '皇室小金冠', en: 'Royal Crown', descZh: '镶嵌宝石的迷你王者金冠！', descEn: 'Tiny gleaming crown set with ruby gems.', price: 650, rarity: 'epic', colors: ['#ffd84d', '#d98f18', '#ff4d79'], styleTag: 'crown' },
  { id: 'hat_wizard_star', cat: 'hat', zh: '星月魔法帽', en: 'Starry Wizard Hat', descZh: '印着金色星星的夜空尖顶帽。', descEn: 'Pointed midnight hat dotted with stars.', price: 480, rarity: 'rare', colors: ['#4a3780', '#7058b5', '#ffe05c'], styleTag: 'wizard' },
  { id: 'hat_frog_hood', cat: 'hat', zh: '青蛙连帽头套', en: 'Froggy Hood', descZh: '顶着两只大眼睛的可爱蛙蛙帽。', descEn: 'Adorable plush frog hood with big eyes.', price: 240, rarity: 'uncommon', colors: ['#72d665', '#4ca647', '#ffffff'], styleTag: 'hood' },
  { id: 'hat_bunny_ears', cat: 'hat', zh: '粉嫩兔耳发箍', en: 'Bunny Ear Band', descZh: '毛绒绒的垂耳兔发箍。', descEn: 'Fluffy pastel bunny ears headband.', price: 220, rarity: 'common', colors: ['#ffffff', '#ff9ec2', '#ffd9e8'], styleTag: 'ears' },
  { id: 'hat_chef_toque', cat: 'hat', zh: '小主厨高帽', en: 'Mini Chef Hat', descZh: '松饼大师专用白色高厨师帽！', descEn: 'Crisp white toque for little bakers.', price: 260, rarity: 'uncommon', colors: ['#ffffff', '#dce4f2', '#ff7070'], styleTag: 'chef' },
  { id: 'hat_santa_cap', cat: 'hat', zh: '冬日圣诞帽', en: 'Festive Santa Cap', descZh: '带着白色绒球的新年小红帽。', descEn: 'Plush crimson cap with a fluffy pom-pom.', price: 320, rarity: 'rare', colors: ['#e84359', '#ffffff', '#ffd452'], styleTag: 'santa' },
  { id: 'hat_pumpkin_cap', cat: 'hat', zh: '万圣南瓜帽', en: 'Pumpkin Cap', descZh: '咧嘴笑的小南瓜派对帽。', descEn: 'Cheerful jack-o-lantern autumn cap.', price: 320, rarity: 'rare', colors: ['#ff8833', '#52a845', '#ffe066'], styleTag: 'pumpkin' },
  { id: 'hat_flower_wreath', cat: 'hat', zh: '春日花环', en: 'Spring Blossom Crown', descZh: '雏菊与樱花编织的小花环。', descEn: 'Woven wreath of daisies and cherry blooms.', price: 290, rarity: 'uncommon', colors: ['#ff9ec4', '#ffe45c', '#6bcf63'], styleTag: 'wreath' },
  { id: 'hat_sailor_cap', cat: 'hat', zh: '水手船长帽', en: 'Sailor Cap', descZh: '清爽的蓝白条纹海军小帽。', descEn: 'Crisp white and navy sea captain cap.', price: 210, rarity: 'common', colors: ['#ffffff', '#4070bf', '#ffd44d'], styleTag: 'cap' },
  { id: 'hat_beanie_knit', cat: 'hat', zh: '条纹针织毛线帽', en: 'Cozy Knit Beanie', descZh: '暖乎乎的手织毛线帽。', descEn: 'Chunky striped knit beanie for chilly nights.', price: 150, rarity: 'common', colors: ['#ff7d8a', '#fff2c9', '#d45265'], styleTag: 'beanie' },
  { id: 'hat_cat_headphones', cat: 'hat', zh: '霓虹猫耳耳机', en: 'Cat-Ear Headphones', descZh: '音游达人必备发光耳机！', descEn: 'Glowing pastel cat-ear gaming headphones.', price: 420, rarity: 'rare', colors: ['#6cd9ff', '#ff80c8', '#36254f'], styleTag: 'headphones' },
  { id: 'hat_sprout_clip', cat: 'hat', zh: '幸运小豆芽发卡', en: 'Lucky Sprout Clip', descZh: '头顶长出嫩绿小苗苗，超呆萌！', descEn: 'Tiny bouncy green sprout hairpin.', price: 120, rarity: 'common', colors: ['#7be067', '#4aa842', '#d4ff9e'], styleTag: 'sprout' },
  { id: 'hat_pirate_tri', cat: 'hat', zh: '海盗船长帽', en: 'Buccaneer Hat', descZh: '带着金色骷髅徽章的小海盗帽。', descEn: 'Adventurous pirate hat with gold trim.', price: 380, rarity: 'rare', colors: ['#362d47', '#ffd44d', '#ff5978'], styleTag: 'pirate' },
  { id: 'hat_halo_angel', cat: 'hat', zh: '圣洁小光环', en: 'Angel Halo', descZh: '柔和发光的黄金小天使环。', descEn: 'Soft glowing golden angel halo.', price: 780, rarity: 'legendary', colors: ['#ffe86b', '#fffbe0', '#ffd026'], styleTag: 'halo' },

  // === CLOTHES (16) ===
  { id: 'cloth_lavender_tee', cat: 'clothes', zh: '兔兔薰衣草T恤', en: 'Bunny Lavender Tee', descZh: '印着小兔剪影的柔软紫色T恤。', descEn: 'Soft violet tee with a cute bunny emblem.', price: 190, rarity: 'common', colors: ['#8e68c4', '#ffffff', '#ff9ec4'], styleTag: 'tee' },
  { id: 'cloth_striped_sweater', cat: 'clothes', zh: '奶白条纹毛衣', en: 'Cream Striped Sweater', descZh: '温暖软糯的条纹针织小毛衣。', descEn: 'Cozy knitted sweater in cream and caramel.', price: 240, rarity: 'common', colors: ['#fff3e0', '#d48248', '#ff9e9e'], styleTag: 'sweater' },
  { id: 'cloth_denim_overall', cat: 'clothes', zh: '小口袋背带裤', en: 'Denim Overalls', descZh: '正前方有个装零食的小口袋！', descEn: 'Classic denim overalls with a treat pocket.', price: 280, rarity: 'uncommon', colors: ['#5b8ad6', '#ffd452', '#fff7e6'], styleTag: 'overall' },
  { id: 'cloth_sailor_uniform', cat: 'clothes', zh: '学院水手服', en: 'Sailor Uniform', descZh: '蓝白领结超可爱的学院小外套。', descEn: 'Crisp navy collar uniform with red ribbon.', price: 340, rarity: 'uncommon', colors: ['#ffffff', '#3d5ea8', '#ff546e'], styleTag: 'sailor' },
  { id: 'cloth_raincoat_duck', cat: 'clothes', zh: '亮黄小雨衣', en: 'Sunny Raincoat', descZh: '雨天出门也不怕淋湿的亮黄雨衣。', descEn: 'Bright waterproof coat for puddle-jumping.', price: 260, rarity: 'uncommon', colors: ['#ffd84d', '#f2a11d', '#63c8ff'], styleTag: 'coat' },
  { id: 'cloth_hoodie_berry', cat: 'clothes', zh: '草莓连帽卫衣', en: 'Berry Hoodie', descZh: '胸口绣着大草莓的宽松卫衣。', descEn: 'Comfy pink hoodie stitched with a berry.', price: 290, rarity: 'uncommon', colors: ['#ff88aa', '#ffffff', '#6fd468'], styleTag: 'hoodie' },
  { id: 'cloth_tuxedo_bowtie', cat: 'clothes', zh: '绅士小礼服', en: 'Dapper Tuxedo', descZh: '打着领结的黑色正式晚礼服。', descEn: 'Crisp evening jacket with crimson bowtie.', price: 460, rarity: 'rare', colors: ['#352c47', '#ffffff', '#ff4f6e'], styleTag: 'tux' },
  { id: 'cloth_princess_dress', cat: 'clothes', zh: '花边公主裙', en: 'Lace Princess Gown', descZh: '层层蕾丝边的梦幻粉色小礼裙。', descEn: 'Twirling pastel pink dress with lace frills.', price: 520, rarity: 'rare', colors: ['#ffa8cf', '#ffffff', '#ffe066'], styleTag: 'dress' },
  { id: 'cloth_kimono_sakura', cat: 'clothes', zh: '樱花小浴衣', en: 'Sakura Yukata', descZh: '印着春日樱花图案的和风浴衣。', descEn: 'Blossom-patterned kimono with gold sash.', price: 480, rarity: 'rare', colors: ['#ff9ec4', '#fff5f8', '#ffd452'], styleTag: 'kimono' },
  { id: 'cloth_tracksuit_mint', cat: 'clothes', zh: '薄荷运动服', en: 'Mint Track Jacket', descZh: '适合跑步和接球比赛的轻便运动服。', descEn: 'Sporty mint tracksuit built for speed.', price: 250, rarity: 'common', colors: ['#6ae0c8', '#ffffff', '#3b9c8c'], styleTag: 'sport' },
  { id: 'cloth_apron_bakery', cat: 'clothes', zh: '甜点师小围裙', en: 'Pastry Apron', descZh: '烤饼干时系着的荷叶边围裙。', descEn: 'Ruffled baker apron dusted with flour.', price: 230, rarity: 'common', colors: ['#fff7ee', '#ff96b0', '#c77c48'], styleTag: 'apron' },
  { id: 'cloth_star_cape', cat: 'clothes', zh: '星座披风', en: 'Constellation Cloak', descZh: '夜空蓝织锦披风，缀满小星星。', descEn: 'Velvet midnight cloak stitched with constellations.', price: 580, rarity: 'epic', colors: ['#3b306e', '#ffd959', '#9980e8'], styleTag: 'cape' },
  { id: 'cloth_plaid_vest', cat: 'clothes', zh: '英伦格子马甲', en: 'Tartan Vest', descZh: '书卷气十足的暖棕色格纹小马甲。', descEn: 'Warm plaid sweater vest for bookish pets.', price: 270, rarity: 'uncommon', colors: ['#b85e46', '#f2cf9e', '#4d322b'], styleTag: 'vest' },
  { id: 'cloth_cloud_pajama', cat: 'clothes', zh: '云朵睡衣', en: 'Cloud Pajamas', descZh: '软绵绵的蓝天白云睡衣套装。', descEn: 'Soft baby-blue pajamas printed with clouds.', price: 240, rarity: 'common', colors: ['#8cd1ff', '#ffffff', '#ffd452'], styleTag: 'pajama' },
  { id: 'cloth_festive_tang', cat: 'clothes', zh: '锦绣新春袄', en: 'Lunar Silk Coat', descZh: '绣着金色祥云的喜庆红色棉袄。', descEn: 'Festive crimson silk jacket with gold cloud knots.', price: 520, rarity: 'rare', colors: ['#e63946', '#ffd44d', '#fff0c4'], styleTag: 'lunar' },
  { id: 'cloth_hero_suit', cat: 'clothes', zh: '像素勇者披肩', en: 'Pixel Hero Tunic', descZh: '绿衣勇者装配红色英雄披风！', descEn: 'Classic RPG hero tunic with valiant cape.', price: 620, rarity: 'epic', colors: ['#59bf59', '#ff5468', '#ffd44d'], styleTag: 'hero' },

  // === GLASSES (12) ===
  { id: 'glass_round_gold', cat: 'glasses', zh: '金色圆框眼镜', en: 'Round Gold Specs', descZh: '学霸气息满满的小金丝眼镜。', descEn: 'Scholarly thin gold round glasses.', price: 140, rarity: 'common', colors: ['#ffd452', '#b5ecff', '#d4901c'], styleTag: 'round' },
  { id: 'glass_heart_pink', cat: 'glasses', zh: '爱心墨镜', en: 'Heart Sunglasses', descZh: '超级甜酷的桃心太阳镜！', descEn: 'Playful pink heart-shaped shades.', price: 210, rarity: 'uncommon', colors: ['#ff6699', '#ffc4d9', '#ffffff'], styleTag: 'heart' },
  { id: 'glass_star_party', cat: 'glasses', zh: '星星派对镜', en: 'Starburst Shades', descZh: '摇滚巨星同款五角星眼镜！', descEn: 'Glam gold star-shaped party glasses.', price: 260, rarity: 'uncommon', colors: ['#ffe04d', '#ff9940', '#ffffff'], styleTag: 'star' },
  { id: 'glass_pixel_8bit', cat: 'glasses', zh: '墨镜大佬款', en: '8-Bit Deal Shades', descZh: '戴上它，气场立刻两米八！', descEn: 'Classic cool pixelated black shades.', price: 240, rarity: 'uncommon', colors: ['#2b2038', '#ffffff', '#635378'], styleTag: 'pixel' },
  { id: 'glass_monocle', cat: 'glasses', zh: '绅士单片眼镜', en: 'Fancy Monocle', descZh: '带着金色小链条的复古单片镜。', descEn: 'Distinguished monocle with gold chain.', price: 320, rarity: 'rare', colors: ['#ffd452', '#a8ebff', '#fff8d4'], styleTag: 'monocle' },
  { id: 'glass_aviator', cat: 'glasses', zh: '飞行员护目镜', en: 'Aviator Goggles', descZh: '冒险必备复古皮质护目镜。', descEn: 'Vintage leather sky-explorer goggles.', price: 280, rarity: 'uncommon', colors: ['#9c6138', '#7cdfff', '#ffd452'], styleTag: 'goggles' },
  { id: 'glass_sleep_mask', cat: 'glasses', zh: '晚安熊猫眼罩', en: 'Sleepy Eye Mask', descZh: '软绵绵的睡午觉神器！', descEn: 'Plush pastel sleeping mask for deep naps.', price: 180, rarity: 'common', colors: ['#b89cf2', '#ffffff', '#ff9ec4'], styleTag: 'mask' },
  { id: 'glass_mint_cateye', cat: 'glasses', zh: '薄荷猫眼墨镜', en: 'Mint Cat-Eye Shades', descZh: '复古优雅的薄荷绿猫眼太阳镜。', descEn: 'Chic mint-green cat-eye sunglasses.', price: 230, rarity: 'uncommon', colors: ['#66e0cc', '#2c3d47', '#ffffff'], styleTag: 'cateye' },
  { id: 'glass_swim_goggles', cat: 'glasses', zh: '海滩潜水镜', en: 'Beach Swim Goggles', descZh: '海边玩水必备透明防溅泳镜。', descEn: 'Aqua swim goggles ready for splashy fun.', price: 170, rarity: 'common', colors: ['#4fc3ff', '#ffe052', '#ffffff'], styleTag: 'swim' },
  { id: 'glass_reading_red', cat: 'glasses', zh: '草莓半框眼镜', en: 'Berry Reading Specs', descZh: '看图鉴时最喜欢的红色方框眼镜。', descEn: 'Smart crimson reading frames.', price: 150, rarity: 'common', colors: ['#e84a6f', '#d9f2ff', '#ffffff'], styleTag: 'square' },
  { id: 'glass_cyber_visor', cat: 'glasses', zh: '未来电玩护目镜', en: 'Arcade Neon Visor', descZh: '在电玩城赢得高分后的炫酷护目镜。', descEn: 'Sleek translucent visor for arcade champs.', price: 420, rarity: 'rare', colors: ['#52e3ff', '#ff70c8', '#33244a'], styleTag: 'visor' },
  { id: 'glass_blush_sticker', cat: 'glasses', zh: '闪亮星星贴', en: 'Sparkle Cheek Stickers', descZh: '眼角贴着可爱闪粉星星！', descEn: 'Glittering star cheek decals.', price: 160, rarity: 'common', colors: ['#ffe45c', '#ff94c8', '#ffffff'], styleTag: 'sticker' },

  // === SHOES (12) ===
  { id: 'shoe_red_sneakers', cat: 'shoes', zh: '活力红帆布鞋', en: 'Crimson Sneakers', descZh: '跑酷和赛跑最舒适的帆布跑鞋！', descEn: 'Bouncy red sneakers built for rooftop jumps.', price: 140, rarity: 'common', colors: ['#f24968', '#ffffff', '#2d1e3b'], styleTag: 'sneaker' },
  { id: 'shoe_rain_boots', cat: 'shoes', zh: '小黄鸭雨靴', en: 'Yellow Rain Boots', descZh: '踩水坑专用防水橡胶雨靴！', descEn: 'Cheerful sunny yellow puddle boots.', price: 160, rarity: 'common', colors: ['#ffd84d', '#ff9924', '#ffffff'], styleTag: 'boot' },
  { id: 'shoe_pink_slippers', cat: 'shoes', zh: '兔兔毛绒拖鞋', en: 'Bunny Plush Slippers', descZh: '室内最软绵暖脚的小拖鞋。', descEn: 'Ultra-soft bunny slippers for indoor lounging.', price: 130, rarity: 'common', colors: ['#ff9ec4', '#ffffff', '#ffdbe8'], styleTag: 'slipper' },
  { id: 'shoe_paw_socks', cat: 'shoes', zh: '条纹长筒袜', en: 'Cozy Striped Socks', descZh: '露出肉垫的粉白条纹暖暖袜。', descEn: 'Toasty pastel striped paw warmers.', price: 110, rarity: 'common', colors: ['#b896f2', '#ffffff', '#ff9ec4'], styleTag: 'socks' },
  { id: 'shoe_mary_jane', cat: 'shoes', zh: '蝴蝶结玛丽珍鞋', en: 'Ribbon Mary Janes', descZh: '搭配裙子的亮漆皮小皮鞋。', descEn: 'Glossy party shoes with dainty bows.', price: 220, rarity: 'uncommon', colors: ['#5c3252', '#ff80aa', '#ffffff'], styleTag: 'maryjane' },
  { id: 'shoe_winter_fur', cat: 'shoes', zh: '雪地毛毛靴', en: 'Snow Fur Boots', descZh: '镶着一圈蓬松白毛的冬日小短靴。', descEn: 'Warm caramel boots trimmed with faux fur.', price: 240, rarity: 'uncommon', colors: ['#c9824f', '#ffffff', '#7a4424'], styleTag: 'snowboot' },
  { id: 'shoe_roller_skates', cat: 'shoes', zh: '彩虹轮滑鞋', en: 'Rainbow Skates', descZh: '在地板上滑出炫酷弧线！', descEn: 'Pastel four-wheel roller skates.', price: 320, rarity: 'rare', colors: ['#6ed9ff', '#ff7fb8', '#ffe45c'], styleTag: 'skates' },
  { id: 'shoe_wing_sandals', cat: 'shoes', zh: '飞翼凉鞋', en: 'Winged Sandals', descZh: '鞋跟长着小羽毛翅膀的传说凉鞋！', descEn: 'Mythical sandals with tiny fluttering wings.', price: 450, rarity: 'epic', colors: ['#ffd85c', '#ffffff', '#7de0ff'], styleTag: 'wingshoe' },
  { id: 'shoe_star_bells', cat: 'shoes', zh: '铃铛小布鞋', en: 'Bell Cloth Shoes', descZh: '每走一步都会发出清脆叮当声。', descEn: 'Embroidered cloth shoes with tiny chime bells.', price: 260, rarity: 'uncommon', colors: ['#e84a5f', '#ffd44d', '#ffffff'], styleTag: 'bellshoe' },
  { id: 'shoe_mint_loafers', cat: 'shoes', zh: '薄荷乐福鞋', en: 'Mint Loafers', descZh: '清新舒适的学院风小皮鞋。', descEn: 'Preppy pastel mint loafers.', price: 180, rarity: 'common', colors: ['#6cd9b8', '#ffffff', '#3d7a68'], styleTag: 'loafer' },
  { id: 'shoe_rocket_boots', cat: 'shoes', zh: '星际喷射靴', en: 'Rocket Boots', descZh: '脚底藏着星星火花推进器！', descEn: 'Playful sci-fi boots with starlight soles.', price: 420, rarity: 'rare', colors: ['#7257d9', '#ffd84d', '#54e3ff'], styleTag: 'rocket' },
  { id: 'shoe_flipflops', cat: 'shoes', zh: '海星人字拖', en: 'Starfish Sandals', descZh: '夏天去海边沙滩的必备凉拖。', descEn: 'Breezy aqua sandals topped with starfish.', price: 140, rarity: 'common', colors: ['#52d1ff', '#ff9c6e', '#ffffff'], styleTag: 'sandal' },

  // === ACCESSORIES (14) ===
  { id: 'acc_red_scarf', cat: 'accessory', zh: '暖心红围巾', en: 'Cozy Red Scarf', descZh: '手工织就的温暖红色小围巾。', descEn: 'Soft hand-knitted red scarf.', price: 120, rarity: 'common', colors: ['#eb4b66', '#ff8aa0', '#fff0f2'], styleTag: 'scarf' },
  { id: 'acc_bell_collar', cat: 'accessory', zh: '金铃铛项圈', en: 'Golden Bell Collar', descZh: '挂着闪亮铃铛的紫色丝带项圈。', descEn: 'Lavender velvet collar with a shiny gold bell.', price: 140, rarity: 'common', colors: ['#8e64c9', '#ffd84d', '#ffffff'], styleTag: 'collar' },
  { id: 'acc_pink_bowtie', cat: 'accessory', zh: '甜心蝴蝶结', en: 'Sweetheart Bowtie', descZh: '大大的桃粉色丝绸蝴蝶结。', descEn: 'Crisp silk bowtie in rosy pink.', price: 130, rarity: 'common', colors: ['#ff75a8', '#ffc2d9', '#ffffff'], styleTag: 'bowtie' },
  { id: 'acc_angel_wings', cat: 'accessory', zh: '纯白小天使翼', en: 'Angel Wings', descZh: '背后悄悄长出一对绒毛小翅膀！', descEn: 'Fluffy feathered white angel wings.', price: 540, rarity: 'epic', colors: ['#ffffff', '#dce8ff', '#ffd85c'], styleTag: 'wings' },
  { id: 'acc_fairy_wings', cat: 'accessory', zh: '水晶蝴蝶翼', en: 'Fairy Butterfly Wings', descZh: '半透明闪烁微光的精灵翅膀。', descEn: 'Iridescent translucent pixie wings.', price: 580, rarity: 'epic', colors: ['#a6f0ff', '#ffb8f0', '#ffffff'], styleTag: 'fairywings' },
  { id: 'acc_bat_wings', cat: 'accessory', zh: '暗夜小蝙蝠翼', en: 'Spooky Bat Wings', descZh: '万圣节派对最酷的小恶魔翅膀！', descEn: 'Playful plum bat wings for spooky nights.', price: 360, rarity: 'rare', colors: ['#593a78', '#331d4a', '#ff70a6'], styleTag: 'batwings' },
  { id: 'acc_mini_backpack', cat: 'accessory', zh: '探索小背包', en: 'Explorer Backpack', descZh: '装着零食和图鉴的迷你帆布包。', descEn: 'Tiny canvas pack stuffed with snacks.', price: 240, rarity: 'uncommon', colors: ['#5287db', '#ffd44d', '#ffffff'], styleTag: 'backpack' },
  { id: 'acc_flower_lei', cat: 'accessory', zh: '海岛花环项链', en: 'Tropical Flower Lei', descZh: '五彩缤纷的热带鸡蛋花环。', descEn: 'Cheerful garland of island blossoms.', price: 210, rarity: 'uncommon', colors: ['#ff88b0', '#ffe052', '#66d468'], styleTag: 'lei' },
  { id: 'acc_star_wand_hold', cat: 'accessory', zh: '魔法星星棒', en: 'Starlight Wand', descZh: '轻轻一挥就会冒出爱心的魔法棒。', descEn: 'Sparkling wand that trails tiny pixel hearts.', price: 380, rarity: 'rare', colors: ['#ffd84d', '#ff80c8', '#ffffff'], styleTag: 'wand' },
  { id: 'acc_camera_neck', cat: 'accessory', zh: '复古拍立得相机', en: 'Retro Mini Camera', descZh: '随时随地拍下美好瞬间的脖挂相机。', descEn: 'Vintage pocket camera on a neck strap.', price: 300, rarity: 'uncommon', colors: ['#ff94b8', '#ffffff', '#4a3d5e'], styleTag: 'camera' },
  { id: 'acc_pearl_necklace', cat: 'accessory', zh: '珍珠项链', en: 'Pearl Necklace', descZh: '温润典雅的三颗大珍珠吊坠。', descEn: 'Dainty string of luminous sea pearls.', price: 340, rarity: 'rare', colors: ['#ffffff', '#ffe8f5', '#ffd86b'], styleTag: 'pearl' },
  { id: 'acc_lantern_charm', cat: 'accessory', zh: '福气红灯笼挂件', en: 'Lucky Lantern Charm', descZh: '带来红火好运的新年福字挂坠。', descEn: 'Tiny glowing red festival lantern charm.', price: 280, rarity: 'rare', colors: ['#eb3b4d', '#ffd44d', '#fff0c4'], styleTag: 'lantern' },
  { id: 'acc_guitar_strap', cat: 'accessory', zh: '迷你乌克丽丽', en: 'Mini Ukulele', descZh: '可以随时弹唱小曲子的木吉他。', descEn: 'Tiny wooden ukulele for sunny strumming.', price: 310, rarity: 'uncommon', colors: ['#d4884a', '#ffe3a8', '#5c331c'], styleTag: 'ukulele' },
  { id: 'acc_gold_medal', cat: 'accessory', zh: '街机冠军金牌', en: 'Arcade Gold Medal', descZh: '闪耀着荣光的冠军纪念勋章！', descEn: 'Gleaming gold medal for true game champions.', price: 500, rarity: 'epic', colors: ['#ffd84d', '#eb4b66', '#fff8d1'], styleTag: 'medal' },

  // === SPECIAL COSTUMES (12) ===
  { id: 'costume_bee', cat: 'costume', zh: '嗡嗡小蜜蜂装', en: 'Bumblebee Suit', descZh: '黑黄条纹配小触角与透明小翅膀！', descEn: 'Striped bee onesie with antennae and wings.', price: 480, rarity: 'rare', colors: ['#ffd84d', '#35263d', '#c7f5ff'], styleTag: 'bee' },
  { id: 'costume_dino', cat: 'costume', zh: '恐龙睡袋连体衣', en: 'Dino Onesie', descZh: '背上长着一排绿色背刺的萌系恐龙装。', descEn: 'Plush green dinosaur onesie with spiky tail.', price: 520, rarity: 'rare', colors: ['#6ad468', '#ffe066', '#419645'], styleTag: 'dino' },
  { id: 'costume_strawberry', cat: 'costume', zh: '鲜果草莓装', en: 'Strawberry Suit', descZh: '穿上去变成一颗圆滚滚的大草莓！', descEn: 'Turns your pet into a giant sweet strawberry.', price: 500, rarity: 'rare', colors: ['#ff577f', '#6fd459', '#ffe89c'], styleTag: 'strawberry' },
  { id: 'costume_astro', cat: 'costume', zh: '太空小宇航员', en: 'Astro Space Suit', descZh: '戴着透明太空头盔去月球漫步！', descEn: 'Crisp white spacesuit with bubble helmet.', price: 720, rarity: 'epic', colors: ['#ffffff', '#63c8ff', '#ff7d38'], styleTag: 'astronaut' },
  { id: 'costume_ghost', cat: 'costume', zh: '捣蛋小幽灵披风', en: 'Boo Ghost Sheet', descZh: '露出一双圆眼睛的万圣节白床单~', descEn: 'Classic spooky-cute sheet ghost costume.', price: 440, rarity: 'rare', colors: ['#ffffff', '#d8d0f2', '#2d1e45'], styleTag: 'ghost' },
  { id: 'costume_magical_girl', cat: 'costume', zh: '星愿魔法使套装', en: 'Starlight Mage', descZh: '粉紫星辰斗篷与闪耀魔导帽套装！', descEn: 'Sparkling lavender star mage ensemble.', price: 850, rarity: 'legendary', colors: ['#a678f5', '#ff82c4', '#ffe45c'], styleTag: 'mage' },
  { id: 'costume_mermaid', cat: 'costume', zh: '人鱼贝壳装', en: 'Mermaid Pearl Suit', descZh: '闪闪发光的海蓝鱼尾与海星发饰！', descEn: 'Shimmering aqua mermaid fin and shell crown.', price: 680, rarity: 'epic', colors: ['#5ee0eb', '#ff9ec4', '#ffd866'], styleTag: 'mermaid' },
  { id: 'costume_lion_dance', cat: 'costume', zh: '瑞狮贺岁服', en: 'Festive Lion Dance', descZh: '新年舞狮套装，喜气洋洋旺旺旺！', descEn: 'Vibrant Lunar New Year lion dance costume.', price: 760, rarity: 'epic', colors: ['#eb3b4d', '#ffd44d', '#ffffff'], styleTag: 'lion' },
  { id: 'costume_reindeer', cat: 'costume', zh: '红鼻子麋鹿装', en: 'Cozy Reindeer Suit', descZh: '圣诞麋鹿鹿角配温暖绒毛披风！', descEn: 'Festive antlers and cozy fleece reindeer cloak.', price: 540, rarity: 'rare', colors: ['#b57245', '#eb445a', '#ffffff'], styleTag: 'reindeer' },
  { id: 'costume_ninja', cat: 'costume', zh: '夜影小忍者', en: 'Shadow Ninja', descZh: '系着紫罗兰色头带的敏捷忍者装！', descEn: 'Sleek midnight ninja outfit with violet scarf.', price: 560, rarity: 'rare', colors: ['#352b4a', '#996ee6', '#ffd452'], styleTag: 'ninja' },
  { id: 'costume_royal_king', cat: 'costume', zh: '绒边国王礼袍', en: 'Royal Velvet Robe', descZh: '白貂绒镶边的尊贵红色皇室长袍！', descEn: 'Crimson velvet royal cape trimmed in ermine.', price: 900, rarity: 'legendary', colors: ['#d63354', '#ffffff', '#ffd84d'], styleTag: 'king' },
  { id: 'costume_sunflower', cat: 'costume', zh: '向日葵花瓣装', en: 'Sunflower Petals', descZh: '脸颊围着一圈金灿灿向日葵花瓣！', descEn: 'Cheerful golden petals framing a smiling face.', price: 460, rarity: 'rare', colors: ['#ffd83b', '#63c456', '#8c5228'], styleTag: 'sunflower' }
];

export const CLOTHING_ITEMS: ClothingItem[] = SEEDS.map((s) => ({
  id: s.id,
  category: s.cat,
  name: { zh: s.zh, en: s.en },
  description: { zh: s.descZh, en: s.descEn },
  price: s.price,
  rarity: s.rarity,
  colors: s.colors,
  styleTag: s.styleTag
}));

export const CLOTHING_MAP: Record<string, ClothingItem> = Object.fromEntries(
  CLOTHING_ITEMS.map((c) => [c.id, c])
);
