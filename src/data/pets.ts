import { PetSpecies } from '../types/game';

export const PET_SPECIES: PetSpecies[] = [
  // === CATS (7) ===
  {
    id: 'cat_ragdoll',
    category: 'cats',
    name: { zh: '奶糖', en: 'Mochi' },
    breed: { zh: '布偶猫', en: 'Ragdoll Cat' },
    description: {
      zh: '温柔的布偶猫，喜欢晒太阳和在毛绒地毯上打盹。',
      en: 'A gentle Ragdoll cat who loves warm sunbeams and soft woven rugs.'
    },
    personality: 'gentle',
    rarity: 'rare',
    adoptPrice: 0,
    favoriteFoods: ['food_salmon_bento', 'food_milk_pudding', 'food_fish_cookie'],
    favoriteToys: ['toy_yarn_ball', 'toy_plush_fish'],
    palette: {
      primary: '#f8f3f7',
      secondary: '#4d4659',
      accent: '#7d738d',
      belly: '#ffffff',
      earInner: '#f7adc3',
      outline: '#2b1b38',
      eye: '#59b5ff',
      cheek: '#ff9cb5'
    },
    bodyStyle: 'cat_pointed',
    quotes: {
      zh: ['今天也要一起玩哦！', '呼噜呼噜…好喜欢这里。', '小鱼干的味道真香！'],
      en: ['Let’s play together today!', 'Purr... this room feels so cozy.', 'Ooh, is that a fish snack?']
    }
  },
  {
    id: 'cat_orange',
    category: 'cats',
    name: { zh: '橘子酱', en: 'Marmalade' },
    breed: { zh: '橘猫', en: 'Ginger Tabby' },
    description: {
      zh: '圆滚滚的橘猫，爬猫爬架是一把好手，对晚餐时刻异常敏感。',
      en: 'A plump ginger tabby who rules the cat tree and never misses dinner.'
    },
    personality: 'playful',
    rarity: 'common',
    adoptPrice: 400,
    favoriteFoods: ['food_tuna_can', 'food_cheese_puff', 'food_baked_fish'],
    favoriteToys: ['toy_feather_wand', 'toy_yarn_ball'],
    palette: {
      primary: '#f6a74c',
      secondary: '#c76926',
      accent: '#ffd89c',
      belly: '#fff4df',
      earInner: '#ff9fb3',
      outline: '#3b1e16',
      eye: '#4b8f4c',
      cheek: '#ff8a8a'
    },
    bodyStyle: 'cat_fluffy',
    quotes: {
      zh: ['猫爬架顶层风景超棒！', '开饭时间到了吗？', '追着毛线球跑最开心啦！'],
      en: ['The view from the cat tree is top notch!', 'Is it snack o’clock yet?', 'Nothing beats chasing yarn!']
    }
  },
  {
    id: 'cat_calico',
    category: 'cats',
    name: { zh: '三花团子', en: 'Dango' },
    breed: { zh: '三花猫', en: 'Calico Cat' },
    description: {
      zh: '充满好奇心的三花猫，总是用亮晶晶的眼睛观察窗外的月亮。',
      en: 'A curious calico who loves watching moonbeams drift across the window.'
    },
    personality: 'curious',
    rarity: 'uncommon',
    adoptPrice: 650,
    favoriteFoods: ['food_matcha_cake', 'food_taiyaki', 'food_milk_tea'],
    favoriteToys: ['toy_bell_collar', 'toy_paper_butterfly'],
    palette: {
      primary: '#fff7ee',
      secondary: '#e87f3d',
      accent: '#3d3345',
      belly: '#ffffff',
      earInner: '#ffb3c4',
      outline: '#2b1b38',
      eye: '#e59a24',
      cheek: '#ff9cb5'
    },
    bodyStyle: 'cat_pointed',
    quotes: {
      zh: ['窗外的星星一闪一闪的！', '那个箱子里藏着什么？', '喵~ 陪我捉迷藏吧！'],
      en: ['Look at those twinkling stars outside!', 'What’s hidden inside that chest?', 'Meow! Let’s play peek-a-boo!']
    }
  },
  {
    id: 'cat_siamese',
    category: 'cats',
    name: { zh: '可可摩卡', en: 'Mocha' },
    breed: { zh: '暹罗猫', en: 'Siamese Cat' },
    description: {
      zh: '优雅又粘人的暹罗小精灵，喜欢端正地坐在电视机前。',
      en: 'An elegant, affectionate Siamese who sits neatly in front of the TV.'
    },
    personality: 'energetic',
    rarity: 'uncommon',
    adoptPrice: 700,
    favoriteFoods: ['food_shrimp_tempura', 'food_cream_tart', 'food_warm_milk'],
    favoriteToys: ['toy_laser_dot', 'toy_feather_wand'],
    palette: {
      primary: '#f2e3cf',
      secondary: '#594238',
      accent: '#7a5d4f',
      belly: '#fbf4ea',
      earInner: '#dba4a8',
      outline: '#2d1c19',
      eye: '#4ebeff',
      cheek: '#f59aa8'
    },
    bodyStyle: 'cat_pointed',
    quotes: {
      zh: ['今天我看起来也很优雅吧？', '我们去玩节奏游戏吧！', '要记得给我梳毛哦。'],
      en: ['Looking graceful today, aren’t I?', 'Let’s try a rhythm game!', 'Don’t forget my daily brushing!']
    }
  },
  {
    id: 'cat_british',
    category: 'cats',
    name: { zh: '蓝莓冻', en: 'Blueberry' },
    breed: { zh: '英短蓝猫', en: 'British Shorthair' },
    description: {
      zh: '圆脸厚毛的蓝猫，最擅长把下巴垫在软垫上打盹。',
      en: 'A chubby-cheeked blue shorthair who excels at cozy afternoon naps.'
    },
    personality: 'sleepy',
    rarity: 'common',
    adoptPrice: 450,
    favoriteFoods: ['food_blueberry_muffin', 'food_chicken_bowl', 'food_yogurt'],
    favoriteToys: ['toy_catnip_mouse', 'toy_soft_pillow'],
    palette: {
      primary: '#8e97b0',
      secondary: '#69728c',
      accent: '#b8c0d4',
      belly: '#cbd2e2',
      earInner: '#e8a2b4',
      outline: '#272a3d',
      eye: '#f7a936',
      cheek: '#f295a8'
    },
    bodyStyle: 'cat_fluffy',
    quotes: {
      zh: ['呼……再睡五分钟就好……', '软垫子真是伟大的发明。', '有蓝莓松饼的话我立刻醒！'],
      en: ['Zzz... just five more minutes...', 'Plush cushions are the greatest invention.', 'I’ll wake up right away for muffins!']
    }
  },
  {
    id: 'cat_scottish',
    category: 'cats',
    name: { zh: '云朵折耳', en: 'Cloudpuff' },
    breed: { zh: '折耳白猫', en: 'Scottish Fold' },
    description: {
      zh: '垂着小耳朵害羞又甜美的白猫，最喜欢戴蝴蝶结。',
      en: 'A sweet, bashful white fold cat who adores pastel ribbons.'
    },
    personality: 'shy',
    rarity: 'rare',
    adoptPrice: 950,
    favoriteFoods: ['food_strawberry_shortcake', 'food_milk_pudding', 'food_honey_toast'],
    favoriteToys: ['toy_plush_bear', 'toy_ribbon_stick'],
    palette: {
      primary: '#ffffff',
      secondary: '#e2daf0',
      accent: '#f5ecf9',
      belly: '#ffffff',
      earInner: '#ffc2d1',
      outline: '#3a2a4d',
      eye: '#9b6ee6',
      cheek: '#ffa6be'
    },
    bodyStyle: 'cat_lop',
    quotes: {
      zh: ['那个…能轻一点摸摸我吗？', '新蝴蝶结好看吗？', '和你待在一起很有安全感。'],
      en: ['Um... could you pet me gently?', 'Do you like my ribbon?', 'I feel so safe with you here.']
    }
  },
  {
    id: 'cat_nebula',
    category: 'cats',
    name: { zh: '星尘咪', en: 'Nebula' },
    breed: { zh: '星空幻影猫', en: 'Starlight Cat' },
    description: {
      zh: '毛色像夜空一样闪耀微光的神秘小猫，只在温柔的灯火下现身。',
      en: 'A celestial cat whose coat shimmers softly like a midnight nebula.'
    },
    personality: 'curious',
    rarity: 'epic',
    adoptPrice: 1800,
    favoriteFoods: ['food_star_candy', 'food_moon_cake', 'food_lavender_tea'],
    favoriteToys: ['toy_star_wand', 'toy_glow_orb'],
    palette: {
      primary: '#4a3d78',
      secondary: '#2c2250',
      accent: '#ffd86b',
      belly: '#7c69b5',
      earInner: '#f09ce0',
      outline: '#1d1233',
      eye: '#ffe478',
      cheek: '#e688d0'
    },
    bodyStyle: 'cat_pointed',
    quotes: {
      zh: ['夜晚的星空在向我们眨眼呢。', '我的尾巴沾了一点星光！', '听，星星在唱歌。'],
      en: ['The night sky is winking at us.', 'Look, stardust on my tail!', 'Listen—the stars are humming.']
    }
  },

  // === DOGS (6) ===
  {
    id: 'dog_shiba',
    category: 'dogs',
    name: { zh: '柴柴包', en: 'Biscuit' },
    breed: { zh: '赤柴犬', en: 'Shiba Inu' },
    description: {
      zh: '表情丰富的招牌小柴犬，每天都元气满满地摇着卷尾巴。',
      en: 'A cheerful Shiba Inu with expressive eyebrows and a bouncy curled tail.'
    },
    personality: 'energetic',
    rarity: 'common',
    adoptPrice: 450,
    favoriteFoods: ['food_beef_bone', 'food_rice_ball', 'food_sweet_potato'],
    favoriteToys: ['toy_tennis_ball', 'toy_rope_tug'],
    palette: {
      primary: '#e59241',
      secondary: '#b86320',
      accent: '#fff5e6',
      belly: '#fffaf0',
      earInner: '#f5ab9e',
      outline: '#361e12',
      eye: '#2d1c16',
      cheek: '#ff968f'
    },
    bodyStyle: 'dog_pointed',
    quotes: {
      zh: ['汪！我们出门散步吧！', '看我的旋转尾巴！', '有小肉干吗？我已经坐好啦！'],
      en: ['Woof! Time for an adventure!', 'Check out my curled tail spin!', 'Did someone say treats? I sat!']
    }
  },
  {
    id: 'dog_corgi',
    category: 'dogs',
    name: { zh: '吐司柯基', en: 'Toastie' },
    breed: { zh: '彭布罗克柯基', en: 'Pembroke Corgi' },
    description: {
      zh: '短腿大耳朵的小柯基，走起路来屁股一扭一扭像一块刚出炉的面包。',
      en: 'A short-legged Corgi with big ears and a bouncy loaf-shaped waddle.'
    },
    personality: 'playful',
    rarity: 'uncommon',
    adoptPrice: 700,
    favoriteFoods: ['food_honey_toast', 'food_pup_cup', 'food_peanut_biscuit'],
    favoriteToys: ['toy_squeaky_duck', 'toy_frisbee'],
    palette: {
      primary: '#df8c3d',
      secondary: '#ba6921',
      accent: '#ffffff',
      belly: '#ffffff',
      earInner: '#ffb2b8',
      outline: '#381e12',
      eye: '#382218',
      cheek: '#ff99a4'
    },
    bodyStyle: 'dog_corgi',
    quotes: {
      zh: ['短腿也能跑得超快哦！', '来追我呀，嘻嘻！', '刚出炉的蜂蜜吐司最棒了！'],
      en: ['Short legs can still sprint fast!', 'Try to catch me!', 'Warm honey toast is life!']
    }
  },
  {
    id: 'dog_poodle',
    category: 'dogs',
    name: { zh: '泡芙卷', en: 'Puff' },
    breed: { zh: '泰迪贵宾', en: 'Toy Poodle' },
    description: {
      zh: '像棉花糖一样蓬松的卷毛小狗，特别喜欢换装打扮。',
      en: 'A curly marshmallow poodle who adores trying on cute outfits.'
    },
    personality: 'gentle',
    rarity: 'uncommon',
    adoptPrice: 680,
    favoriteFoods: ['food_berry_parfait', 'food_macaron', 'food_lamb_stew'],
    favoriteToys: ['toy_plush_bear', 'toy_bell_ball'],
    palette: {
      primary: '#d89b6c',
      secondary: '#b07144',
      accent: '#f5d2b0',
      belly: '#f5d2b0',
      earInner: '#e8a298',
      outline: '#331d13',
      eye: '#261714',
      cheek: '#ff969e'
    },
    bodyStyle: 'dog_floppy',
    quotes: {
      zh: ['今天戴哪顶小帽子呢？', '抱抱我，毛茸茸的超级暖和！', '洗完澡要吹得蓬蓬的~'],
      en: ['Which hat should we wear today?', 'Give me a fluffy hug!', 'Blow-dry me extra poofy after bath!']
    }
  },
  {
    id: 'dog_husky',
    category: 'dogs',
    name: { zh: '雪球哈士奇', en: 'Frosty' },
    breed: { zh: '西伯利亚雪橇犬', en: 'Siberian Husky' },
    description: {
      zh: '蓝眼睛的帅气二哈，虽然表情酷酷的，其实超级喜欢被夸奖。',
      en: 'A bright-eyed Husky who acts cool yet melts at every single compliment.'
    },
    personality: 'energetic',
    rarity: 'rare',
    adoptPrice: 1100,
    favoriteFoods: ['food_ice_cream_cone', 'food_salmon_bento', 'food_beef_bone'],
    favoriteToys: ['toy_frisbee', 'toy_snow_ball'],
    palette: {
      primary: '#75829c',
      secondary: '#424b63',
      accent: '#ffffff',
      belly: '#ffffff',
      earInner: '#f0aab8',
      outline: '#1e2130',
      eye: '#60c8ff',
      cheek: '#f599aa'
    },
    bodyStyle: 'dog_pointed',
    quotes: {
      zh: ['嗷呜~ 我是雪原小狼！', '再来一局跳跃挑战吧！', '冰箱里还有冰淇淋吗？'],
      en: ['Awooo~ Mini snow wolf reporting!', 'Let’s beat our high score in Jump!', 'Got any ice cream left?']
    }
  },
  {
    id: 'dog_golden',
    category: 'dogs',
    name: { zh: '麦兜金毛', en: 'Sunny' },
    breed: { zh: '金毛寻回犬', en: 'Golden Retriever' },
    description: {
      zh: '永远带着微笑的小太阳，会安静地把玩具叼到你脚边。',
      en: 'A golden ray of sunshine who always brings his favorite toy to greet you.'
    },
    personality: 'gentle',
    rarity: 'common',
    adoptPrice: 500,
    favoriteFoods: ['food_chicken_bowl', 'food_peanut_biscuit', 'food_apple_slices'],
    favoriteToys: ['toy_tennis_ball', 'toy_plush_fish'],
    palette: {
      primary: '#f4c15d',
      secondary: '#d19232',
      accent: '#ffeaa8',
      belly: '#fff6d6',
      earInner: '#f0a695',
      outline: '#3b2410',
      eye: '#362115',
      cheek: '#ff968a'
    },
    bodyStyle: 'dog_floppy',
    quotes: {
      zh: ['你回来啦！我一直在这里等你。', '把这个球送给你，一起玩吧！', '摸摸头最幸福了~'],
      en: ['You’re back! I waited right here!', 'I brought you my favorite ball!', 'Head pats make the whole day bright!']
    }
  },
  {
    id: 'dog_dalmatian',
    category: 'dogs',
    name: { zh: '斑点奥利', en: 'Ollie' },
    breed: { zh: '大麦町犬', en: 'Dalmatian' },
    description: {
      zh: '身上有心形小斑点的活力小狗，梦想成为房间里最棒的跑酷冠军。',
      en: 'A spotted pup with a heart-shaped patch who dreams of racing trophies.'
    },
    personality: 'playful',
    rarity: 'rare',
    adoptPrice: 1050,
    favoriteFoods: ['food_berry_parfait', 'food_meatball_skewer', 'food_pup_cup'],
    favoriteToys: ['toy_rope_tug', 'toy_soccer_ball'],
    palette: {
      primary: '#fbf9ff',
      secondary: '#2f293b',
      accent: '#e3dcf0',
      belly: '#ffffff',
      earInner: '#f7a6ba',
      outline: '#221a30',
      eye: '#3a2947',
      cheek: '#ff94ad'
    },
    bodyStyle: 'dog_floppy',
    quotes: {
      zh: ['数数看我身上有多少个小斑点！', '赛跑的话我绝对不会输！', '红围巾配我是不是很帅？'],
      en: ['Can you count all my lucky spots?', 'Bet I can win the pet race!', 'How stylish is my spotted coat?']
    }
  },

  // === RABBITS (5) ===
  {
    id: 'rabbit_lop',
    category: 'rabbits',
    name: { zh: '垂耳棉花', en: 'Velvet' },
    breed: { zh: '荷兰垂耳兔', en: 'Holland Lop' },
    description: {
      zh: '两只软绵绵长耳朵垂在脸颊旁，咬胡萝卜时脸颊会鼓起来。',
      en: 'A floppy-eared bunny whose cheeks puff up whenever munching carrots.'
    },
    personality: 'shy',
    rarity: 'common',
    adoptPrice: 420,
    favoriteFoods: ['food_carrot_cake', 'food_fresh_carrot', 'food_clover_salad'],
    favoriteToys: ['toy_carrot_plush', 'toy_wood_rattle'],
    palette: {
      primary: '#f6d5c4',
      secondary: '#d6a690',
      accent: '#fff5ef',
      belly: '#ffffff',
      earInner: '#f7a6b8',
      outline: '#382124',
      eye: '#4d2b36',
      cheek: '#ff8da8'
    },
    bodyStyle: 'rabbit_lop',
    quotes: {
      zh: ['喀嚓喀嚓…胡萝卜好甜！', '耳朵太长有时会遮住眼睛呢…', '谢谢你的温柔陪伴。'],
      en: ['Crunch crunch... sweet carrots!', 'My floppy ears sometimes tickle my nose...', 'Thank you for being so gentle.']
    }
  },
  {
    id: 'rabbit_angora',
    category: 'rabbits',
    name: { zh: '雪球兔', en: 'Snowball' },
    breed: { zh: '安哥拉长毛兔', en: 'Angora Bunny' },
    description: {
      zh: '白得像刚落的雪花一样的毛绒小兔，跑动时会变成一团跳动的小云朵。',
      en: 'A snow-white Angora rabbit who bounces across the rug like a cloud.'
    },
    personality: 'gentle',
    rarity: 'uncommon',
    adoptPrice: 680,
    favoriteFoods: ['food_strawberry_shortcake', 'food_fresh_carrot', 'food_berry_juice'],
    favoriteToys: ['toy_ribbon_stick', 'toy_soft_pillow'],
    palette: {
      primary: '#ffffff',
      secondary: '#e8e0f5',
      accent: '#ffdbe8',
      belly: '#ffffff',
      earInner: '#ffaec4',
      outline: '#392647',
      eye: '#e65c8a',
      cheek: '#ff9cb5'
    },
    bodyStyle: 'rabbit_upright',
    quotes: {
      zh: ['蹦蹦跳跳！今天心情粉粉的~', '帮我梳理绒毛吧！', '草莓的味道像春天一样。'],
      en: ['Hop hop! Feeling extra cozy today!', 'Brush my fluffy coat, please!', 'Strawberries taste just like spring.']
    }
  },
  {
    id: 'rabbit_matcha',
    category: 'rabbits',
    name: { zh: '抹茶麻薯', en: 'Matcha' },
    breed: { zh: '青草小兔', en: 'Meadow Bunny' },
    description: {
      zh: '带着淡淡茶香的嫩绿小兔，喜欢躲在盆栽旁边打盹。',
      en: 'A tea-scented pastel green bunny who loves napping near potted ferns.'
    },
    personality: 'sleepy',
    rarity: 'rare',
    adoptPrice: 920,
    favoriteFoods: ['food_matcha_cake', 'food_clover_salad', 'food_lavender_tea'],
    favoriteToys: ['toy_flower_crown', 'toy_carrot_plush'],
    palette: {
      primary: '#b9e3a8',
      secondary: '#86bf73',
      accent: '#edfbe4',
      belly: '#f7fff0',
      earInner: '#f7b2c4',
      outline: '#243b24',
      eye: '#385432',
      cheek: '#ff9cb0'
    },
    bodyStyle: 'rabbit_upright',
    quotes: {
      zh: ['植物角这里好清凉呀~', '泡一壶温热的茶吧。', '呼…叶子在摇摆。'],
      en: ['It’s so cool and peaceful by the plants~', 'Let’s brew a warm cup of tea.', 'Zzz... watching leaves sway.']
    }
  },
  {
    id: 'rabbit_moon',
    category: 'rabbits',
    name: { zh: '玉兔霓裳', en: 'Luna' },
    breed: { zh: '月宫玉兔', en: 'Moon Rabbit' },
    description: {
      zh: '耳朵尖泛着金色月辉的传说小兔，每逢满月夜晚就会轻轻跳起舞。',
      en: 'A mythical bunny tipped with moonlight gold who dances beneath the full moon.'
    },
    personality: 'curious',
    rarity: 'epic',
    adoptPrice: 1750,
    favoriteFoods: ['food_moon_cake', 'food_star_candy', 'food_milk_pudding'],
    favoriteToys: ['toy_star_wand', 'toy_paper_butterfly'],
    palette: {
      primary: '#ede3ff',
      secondary: '#c4aee8',
      accent: '#ffd85c',
      belly: '#ffffff',
      earInner: '#ffc4dc',
      outline: '#2d1c45',
      eye: '#ff8ec4',
      cheek: '#ffa6cd'
    },
    bodyStyle: 'rabbit_upright',
    quotes: {
      zh: ['月亮上的桂花开了吗？', '我为你捣了一块甜滋滋的年糕~', '月光晒在身上暖暖的！'],
      en: ['Look at the moon shining through the glass!', 'I pounded a sweet mochi treat for you~', 'Moonlight feels so cozy on my ears!']
    }
  },
  {
    id: 'rabbit_choco',
    category: 'rabbits',
    name: { zh: '可可兔', en: 'Cocoa' },
    breed: { zh: '黑糖侏儒兔', en: 'Cocoa Dwarf' },
    description: {
      zh: '像松露巧克力一样小巧圆润，跑起来只看得到一颗白色的绒球尾巴。',
      en: 'A pocket-sized chocolate bunny with a cotton-puff white tail.'
    },
    personality: 'playful',
    rarity: 'uncommon',
    adoptPrice: 660,
    favoriteFoods: ['food_choco_donut', 'food_carrot_cake', 'food_hot_cocoa'],
    favoriteToys: ['toy_carrot_plush', 'toy_bell_ball'],
    palette: {
      primary: '#7d5444',
      secondary: '#59372a',
      accent: '#f5dec9',
      belly: '#f5dec9',
      earInner: '#e89ba8',
      outline: '#291611',
      eye: '#261410',
      cheek: '#f58999'
    },
    bodyStyle: 'rabbit_lop',
    quotes: {
      zh: ['才不是巧克力点心呢，我是真兔兔！', '热可可加棉花糖最棒了！', '我们玩消消乐吧！'],
      en: ['Hey, I’m a real bunny, not a truffle!', 'Hot cocoa with marshmallows is best!', 'Let’s play Garden Match!']
    }
  },

  // === BEARS (5) ===
  {
    id: 'bear_honey',
    category: 'bears',
    name: { zh: '蜂蜜布朗', en: 'Barnaby' },
    breed: { zh: '蜜糖棕熊', en: 'Honey Bear' },
    description: {
      zh: '憨厚又温暖的小棕熊，抱起来像一只刚晒过太阳的泰迪熊。',
      en: 'A warm-hearted honey bear who gives the coziest sun-warmed hugs.'
    },
    personality: 'gentle',
    rarity: 'common',
    adoptPrice: 480,
    favoriteFoods: ['food_honey_pancake', 'food_apple_slices', 'food_salmon_bento'],
    favoriteToys: ['toy_plush_bear', 'toy_wood_rattle'],
    palette: {
      primary: '#c98855',
      secondary: '#965c31',
      accent: '#f5d29c',
      belly: '#f5d29c',
      earInner: '#e8a87c',
      outline: '#331c10',
      eye: '#26140c',
      cheek: '#f28c88'
    },
    bodyStyle: 'bear_round',
    quotes: {
      zh: ['闻到了蜂蜜松饼的香气！', '累了的话靠着我休息一会儿吧。', '今天也要慢慢享受生活。'],
      en: ['Did someone flip honey pancakes?', 'Rest against my fur if you’re tired.', 'Taking life slow and cozy today.']
    }
  },
  {
    id: 'bear_panda',
    category: 'bears',
    name: { zh: '滚滚竹子', en: 'Bamboo' },
    breed: { zh: '大熊猫', en: 'Giant Panda' },
    description: {
      zh: '圆滚滚的国宝小熊猫，最喜欢抱着竹笋在地上打滚卖萌。',
      en: 'A roly-poly panda who loves tumbling across the rug with fresh bamboo.'
    },
    personality: 'sleepy',
    rarity: 'rare',
    adoptPrice: 1000,
    favoriteFoods: ['food_bamboo_bun', 'food_rice_ball', 'food_apple_slices'],
    favoriteToys: ['toy_bamboo_ring', 'toy_soft_pillow'],
    palette: {
      primary: '#ffffff',
      secondary: '#2d2938',
      accent: '#e0d8ec',
      belly: '#ffffff',
      earInner: '#2d2938',
      outline: '#1d1826',
      eye: '#221d2b',
      cheek: '#ff99b0'
    },
    bodyStyle: 'bear_panda',
    quotes: {
      zh: ['滚来滚去…好舒服呀！', '竹笋包子再来两个！', '黑眼圈不是熬夜，是天生时尚！'],
      en: ['Rolling around the rug is pure bliss!', 'Two more bamboo buns, please!', 'My eye patches are natural fashion!']
    }
  },
  {
    id: 'bear_polar',
    category: 'bears',
    name: { zh: '北极奶昔', en: 'Meringue' },
    breed: { zh: '北极小熊', en: 'Polar Cub' },
    description: {
      zh: '凉爽软萌的雪白小熊，喜欢对着鱼缸和雪糕发呆。',
      en: 'A frosty-sweet polar cub who daydreams about icy treats and snow.'
    },
    personality: 'shy',
    rarity: 'uncommon',
    adoptPrice: 740,
    favoriteFoods: ['food_ice_cream_cone', 'food_baked_fish', 'food_warm_milk'],
    favoriteToys: ['toy_snow_ball', 'toy_plush_fish'],
    palette: {
      primary: '#f4f9ff',
      secondary: '#cde0f5',
      accent: '#ffffff',
      belly: '#ffffff',
      earInner: '#b5d6f7',
      outline: '#273652',
      eye: '#26344d',
      cheek: '#ff9fb8'
    },
    bodyStyle: 'bear_round',
    quotes: {
      zh: ['房间暖暖的，但我还是喜欢吃冰淇淋~', '小鱼在水里游得真欢快！', '牵着手就不会冷啦。'],
      en: ['It’s cozy inside, yet ice cream still hits the spot!', 'Those fish look so happy!', 'Holding paws keeps us warm.']
    }
  },
  {
    id: 'bear_redpanda',
    category: 'bears',
    name: { zh: '松果小熊猫', en: 'Maple' },
    breed: { zh: '红熊猫', en: 'Red Panda' },
    description: {
      zh: '有着蓬松条纹大尾巴的小可爱，受到惊喜时会举起双爪站立！',
      en: 'A fluffy-tailed red panda who stands tall with raised paws when excited!'
    },
    personality: 'curious',
    rarity: 'rare',
    adoptPrice: 1120,
    favoriteFoods: ['food_apple_slices', 'food_chestnut_tart', 'food_berry_juice'],
    favoriteToys: ['toy_acorn_ball', 'toy_feather_wand'],
    palette: {
      primary: '#d96236',
      secondary: '#4a261f',
      accent: '#fff2de',
      belly: '#4a261f',
      earInner: '#fff2de',
      outline: '#2b1312',
      eye: '#241414',
      cheek: '#ff968f'
    },
    bodyStyle: 'bear_panda',
    quotes: {
      zh: ['看我站起来！是不是威风凛凛？', '我的大尾巴可以当枕头用哦！', '苹果脆片咔哧咔哧~'],
      en: ['Look at me stand tall—fierce, right?', 'My fluffy tail doubles as a pillow!', 'Apple slices go crunch crunch~']
    }
  },
  {
    id: 'bear_gummy',
    category: 'bears',
    name: { zh: '草莓糖熊', en: 'Gummy' },
    breed: { zh: '蜜桃糖果熊', en: 'Berry Bear' },
    description: {
      zh: '粉嫩如草莓软糖般的梦幻小熊，走到哪里都会留下甜香。',
      en: 'A pastel strawberry bear as sweet as berry jelly drops.'
    },
    personality: 'playful',
    rarity: 'epic',
    adoptPrice: 1650,
    favoriteFoods: ['food_strawberry_shortcake', 'food_star_candy', 'food_berry_parfait'],
    favoriteToys: ['toy_glow_orb', 'toy_plush_bear'],
    palette: {
      primary: '#ff9eb8',
      secondary: '#e06b8d',
      accent: '#ffe3ec',
      belly: '#ffe8f0',
      earInner: '#ffd1df',
      outline: '#451c2e',
      eye: '#3b182a',
      cheek: '#ff6994'
    },
    bodyStyle: 'bear_round',
    quotes: {
      zh: ['今天也是甜度满分的一天！', '一起跳个开心的舞吧！', '草莓蛋糕是最伟大的宝藏！'],
      en: ['Today’s sweetness meter is at 100%!', 'Let’s do a happy little dance!', 'Strawberry cake is true treasure!']
    }
  },
  {
    id: 'rodent_hamster',
    category: 'bears',
    name: { zh: '布丁仓鼠', en: 'Pipkin' },
    breed: { zh: '金丝熊仓鼠', en: 'Golden Hamster' },
    description: {
      zh: '腮帮子里总是塞满葵花籽的小仓鼠，在木质跑轮和蓝色透明管道里穿梭不停！',
      en: 'A cheek-stuffing golden hamster who zooms through tunnels and spins his wooden wheel.'
    },
    personality: 'energetic',
    rarity: 'common',
    adoptPrice: 380,
    favoriteFoods: ['food_sunflower_seeds', 'food_peanut_biscuit', 'food_cheese_puff'],
    favoriteToys: ['toy_acorn_ball', 'toy_bell_ball'],
    palette: {
      primary: '#f5b55d',
      secondary: '#d47f2f',
      accent: '#fff5de',
      belly: '#ffffff',
      earInner: '#ffa6b8',
      outline: '#3b2112',
      eye: '#26150e',
      cheek: '#ff8a8a'
    },
    bodyStyle: 'rodent_hamster',
    quotes: {
      zh: ['呼哧呼哧…跑轮转起来啦！', '腮帮子还能再塞三颗瓜子！', '蓝色小管道探险出发！'],
      en: ['Spin spin spin goes my wooden wheel!', 'Room for three more sunflower seeds in my cheeks!', 'Tunnel adventure time!']
    }
  },

  // === BIRDS (5) ===
  {
    id: 'bird_cockatiel',
    category: 'birds',
    name: { zh: '柠檬冠', en: 'Pip' },
    breed: { zh: '玄凤鹦鹉', en: 'Cockatiel' },
    description: {
      zh: '头顶翘着小黄冠的爱唱歌小鸟，脸颊上有两团标志性腮红。',
      en: 'A crested whistling cockatiel with rosy cheeks and sunny feathers.'
    },
    personality: 'energetic',
    rarity: 'common',
    adoptPrice: 380,
    favoriteFoods: ['food_sunflower_seeds', 'food_millet_bar', 'food_apple_slices'],
    favoriteToys: ['toy_swing_perch', 'toy_bell_ball'],
    palette: {
      primary: '#fff2a6',
      secondary: '#c2bdd4',
      accent: '#ffe04d',
      belly: '#fff9d6',
      earInner: '#ff6f61',
      outline: '#362b42',
      eye: '#261e30',
      cheek: '#ff6f59'
    },
    bodyStyle: 'bird_crest',
    quotes: {
      zh: ['啾啾~ 听我新学的口哨歌！', '葵花籽是世界上最棒的零食！', '我的羽冠今天站得笔直！'],
      en: ['Chirp chirp! Hear my new whistle tune!', 'Sunflower seeds are pure gold!', 'My crest is standing tall today!']
    }
  },
  {
    id: 'bird_bluebird',
    category: 'birds',
    name: { zh: '青鸟啾啾', en: 'Azure' },
    breed: { zh: '幸福蓝知更', en: 'Bluebird' },
    description: {
      zh: '传说会带来幸运的天蓝色小鸟，轻盈地落在床头唱歌。',
      en: 'A sky-blue songbird believed to bring cozy luck to every morning.'
    },
    personality: 'gentle',
    rarity: 'uncommon',
    adoptPrice: 640,
    favoriteFoods: ['food_blueberry_muffin', 'food_berry_juice', 'food_millet_bar'],
    favoriteToys: ['toy_ribbon_stick', 'toy_swing_perch'],
    palette: {
      primary: '#6ec3ff',
      secondary: '#3c8bd4',
      accent: '#fff5e6',
      belly: '#fff5e6',
      earInner: '#f7a8b8',
      outline: '#1b2b4d',
      eye: '#1c243b',
      cheek: '#ff98ad'
    },
    bodyStyle: 'bird_round',
    quotes: {
      zh: ['叽叽喳喳，好运正在赶来的路上！', '蓝莓的味道让我羽毛闪闪发亮。', '窗外的风好温柔啊。'],
      en: ['Tweet! Good luck is flying your way!', 'Blueberries make my feathers shimmer.', 'What a gentle breeze by the window!']
    }
  },
  {
    id: 'bird_duckling',
    category: 'birds',
    name: { zh: '小黄鸭嘎嘎', en: 'Waddles' },
    breed: { zh: '甜心小黄鸭', en: 'Sunny Duckling' },
    description: {
      zh: '洗澡时最开心的绒毛小黄鸭，喜欢在水碗旁拍打翅膀。',
      en: 'A fluffy yellow duckling who turns every bath into a splash party.'
    },
    personality: 'playful',
    rarity: 'common',
    adoptPrice: 400,
    favoriteFoods: ['food_corn_soup', 'food_clover_salad', 'food_bread_crumb'],
    favoriteToys: ['toy_squeaky_duck', 'toy_bubble_wand'],
    palette: {
      primary: '#ffdf57',
      secondary: '#f2a922',
      accent: '#ff8743',
      belly: '#fff4ad',
      earInner: '#ff8743',
      outline: '#3d2410',
      eye: '#261a14',
      cheek: '#ff8c8c'
    },
    bodyStyle: 'bird_round',
    quotes: {
      zh: ['嘎嘎！洗泡泡浴的时间到了吗？', '摇摇摆摆走过来给你一个抱抱！', '玉米浓汤暖呼呼的真好喝~'],
      en: ['Quack! Is it bubble bath time yet?', 'Waddling right over for a hug!', 'Warm corn soup is quack-tastic!']
    }
  },
  {
    id: 'bird_owl',
    category: 'birds',
    name: { zh: '夜曲猫头鹰', en: 'Owlet' },
    breed: { zh: '奶茶雪鸮', en: 'Barn Owlet' },
    description: {
      zh: '白天眯着眼睛犯困、夜晚却精神十足的小书虫猫头鹰。',
      en: 'A bookish little owlet who dozes at noon and comes alive under moonlight.'
    },
    personality: 'sleepy',
    rarity: 'rare',
    adoptPrice: 980,
    favoriteFoods: ['food_chestnut_tart', 'food_lavender_tea', 'food_baked_fish'],
    favoriteToys: ['toy_star_wand', 'toy_paper_butterfly'],
    palette: {
      primary: '#e0c6a8',
      secondary: '#9c785c',
      accent: '#fff6eb',
      belly: '#fff6eb',
      earInner: '#b58d6e',
      outline: '#302019',
      eye: '#ffbe47',
      cheek: '#f0948d'
    },
    bodyStyle: 'bird_crest',
    quotes: {
      zh: ['咕咕…月亮升起来我就有精神啦！', '书架上那本图鉴真好看。', '转动脑袋看看房间每一个角落~'],
      en: ['Hoo... moonrise means wide-awake time!', 'That encyclopedia on the shelf looks great.', 'Looking around with a wise head tilt~']
    }
  },
  {
    id: 'bird_phoenix',
    category: 'birds',
    name: { zh: '绯羽雀灵', en: 'Ember' },
    breed: { zh: '迷你朱雀', en: 'Sunbird Phoenix' },
    description: {
      zh: '尾羽带着温暖金色火光的祥瑞小鸟，能让整个房间都暖融融的。',
      en: 'A mythical ember-plumed bird whose tail glows like a cozy hearth.'
    },
    personality: 'energetic',
    rarity: 'legendary',
    adoptPrice: 2800,
    favoriteFoods: ['food_golden_peach', 'food_spice_cookie', 'food_sunflower_seeds'],
    favoriteToys: ['toy_glow_orb', 'toy_feather_wand'],
    palette: {
      primary: '#ff6d57',
      secondary: '#d13245',
      accent: '#ffe066',
      belly: '#ffb870',
      earInner: '#ffe066',
      outline: '#3b121c',
      eye: '#fff080',
      cheek: '#ff9c66'
    },
    bodyStyle: 'bird_crest',
    quotes: {
      zh: ['我的羽毛就像冬日里的小壁炉~', '金色的光芒会守护你的梦境！', '一起创造最闪亮的一天吧！'],
      en: ['My feathers are warm as a winter hearth~', 'Golden sparks will guard your cozy dreams!', 'Let’s make today shine bright!']
    }
  },

  // === FANTASY CREATURES (4) ===
  {
    id: 'fantasy_dragon',
    category: 'fantasy',
    name: { zh: '紫晶小龙', en: 'Amethyst' },
    breed: { zh: '梦境幼龙', en: 'Dream Dragon' },
    description: {
      zh: '长着小肉翅和星星角的紫色幼龙，守护着房间里的宝箱。',
      en: 'A tiny lavender dragon with stubby wings who guards your treasure chest.'
    },
    personality: 'curious',
    rarity: 'epic',
    adoptPrice: 1900,
    favoriteFoods: ['food_star_candy', 'food_meatball_skewer', 'food_golden_peach'],
    favoriteToys: ['toy_treasure_gem', 'toy_glow_orb'],
    palette: {
      primary: '#a77ce6',
      secondary: '#6d47ab',
      accent: '#ffd86b',
      belly: '#f5e6ff',
      earInner: '#ff9ee0',
      outline: '#291547',
      eye: '#ffe066',
      cheek: '#ff8cd1'
    },
    bodyStyle: 'fantasy_dragon',
    quotes: {
      zh: ['宝箱里的金币闪闪发光！', '看我扇动小翅膀~ 虽然只能飞半米高！', '嗷呜！我可是很威严的龙哦！'],
      en: ['Look at all those shiny coins in the chest!', 'Flapping my tiny wings—two feet off the rug!', 'Rawr! Fear my cozy cuteness!']
    }
  },
  {
    id: 'fantasy_unicorn',
    category: 'fantasy',
    name: { zh: '彩虹独角马', en: 'Sprinkle' },
    breed: { zh: '云端独角兽', en: 'Cloud Unicorn' },
    description: {
      zh: '有着棉花糖鬃毛和糖果角的小独角兽，走过的地方仿佛有彩虹闪烁。',
      en: 'A pastel unicorn with cotton-candy mane and a sparkling golden horn.'
    },
    personality: 'gentle',
    rarity: 'legendary',
    adoptPrice: 3000,
    favoriteFoods: ['food_rainbow_tart', 'food_strawberry_shortcake', 'food_star_candy'],
    favoriteToys: ['toy_star_wand', 'toy_flower_crown'],
    palette: {
      primary: '#fff7fc',
      secondary: '#ff9ee5',
      accent: '#7ce3ff',
      belly: '#ffffff',
      earInner: '#ffc4eb',
      outline: '#3d1e4d',
      eye: '#7257d9',
      cheek: '#ff8cc8'
    },
    bodyStyle: 'fantasy_unicorn',
    quotes: {
      zh: ['我的独角在为你许愿哦！', '彩虹派的味道就像美梦一样。', '今天也要充满魔法和微笑~'],
      en: ['My horn is glowing with a cozy wish for you!', 'Rainbow tarts taste like sweet dreams.', 'Sprinkling gentle magic everywhere~']
    }
  },
  {
    id: 'fantasy_fox',
    category: 'fantasy',
    name: { zh: '九尾狐铃', en: 'Kitsune' },
    breed: { zh: '樱花灵狐', en: 'Sakura Fox' },
    description: {
      zh: '带着金色小铃铛的樱花色灵狐，尾巴像花瓣一样蓬松。',
      en: 'A blossom-pink spirit fox wearing a bell, with petal-soft fluffy tails.'
    },
    personality: 'playful',
    rarity: 'epic',
    adoptPrice: 1850,
    favoriteFoods: ['food_taiyaki', 'food_sakura_mochi', 'food_salmon_bento'],
    favoriteToys: ['toy_bell_collar', 'toy_paper_butterfly'],
    palette: {
      primary: '#ffb5cb',
      secondary: '#de6b94',
      accent: '#fff5f8',
      belly: '#ffffff',
      earInner: '#ffe0eb',
      outline: '#421a2d',
      eye: '#ffd44d',
      cheek: '#ff7aa8'
    },
    bodyStyle: 'fantasy_fox',
    quotes: {
      zh: ['叮铃~ 我的铃铛在召唤快乐！', '樱花大福香香甜甜的~', '要不要猜猜我藏在哪里？'],
      en: ['Jingle~ My bell calls for joyful times!', 'Sakura mochi is my absolute favorite!', 'Can you guess where I’m hiding?']
    }
  },
  {
    id: 'fantasy_slime',
    category: 'fantasy',
    name: { zh: '果冻波波', en: 'Jellypop' },
    breed: { zh: '星露史莱姆', en: 'Star Slime' },
    description: {
      zh: '弹弹润润的薄荷蓝小史莱姆，头顶冒着一颗会发光的小嫩芽。',
      en: 'A bouncy mint-blue slime with a glowing sprout perched on top.'
    },
    personality: 'curious',
    rarity: 'rare',
    adoptPrice: 900,
    favoriteFoods: ['food_berry_juice', 'food_ice_cream_cone', 'food_milk_pudding'],
    favoriteToys: ['toy_bubble_wand', 'toy_glow_orb'],
    palette: {
      primary: '#7ce8e0',
      secondary: '#45b8bd',
      accent: '#d4fffb',
      belly: '#b5faf4',
      earInner: '#98f582',
      outline: '#163d47',
      eye: '#1c3a47',
      cheek: '#ff96b8'
    },
    bodyStyle: 'fantasy_slime',
    quotes: {
      zh: ['噗叽噗叽~ 弹起来超解压！', '头顶的小叶子在吸收月光呢。', '最喜欢喝冰凉凉的果汁了！'],
      en: ['Boing boing~ So squishy and bouncy!', 'My sprout is soaking up the moonlight.', 'Chilled berry juice keeps me glossy!']
    }
  },

  // === AQUATIC CREATURES (4) ===
  {
    id: 'aquatic_axolotl',
    category: 'aquatic',
    name: { zh: '泡泡六角龙', en: 'Bubbles' },
    breed: { zh: '粉樱六角恐龙', en: 'Pink Axolotl' },
    description: {
      zh: '永远挂着治愈笑容的粉红六角恐龙，头侧的羽状腮一摇一摆。',
      en: 'A smiling pink axolotl whose feathery gills wiggle happily when patted.'
    },
    personality: 'playful',
    rarity: 'rare',
    adoptPrice: 1150,
    favoriteFoods: ['food_shrimp_tempura', 'food_berry_parfait', 'food_milk_pudding'],
    favoriteToys: ['toy_bubble_wand', 'toy_plush_fish'],
    palette: {
      primary: '#ffb8d2',
      secondary: '#e86898',
      accent: '#ffe3ee',
      belly: '#ffeaf2',
      earInner: '#ff5e99',
      outline: '#45182d',
      eye: '#261420',
      cheek: '#ff6ea6'
    },
    bodyStyle: 'aquatic_axolotl',
    quotes: {
      zh: ['咕噜咕噜~ 今天也是微笑的一天！', '好喜欢水碗旁边清凉的感觉！', '看我吹出最大的泡泡！'],
      en: ['Bloop bloop~ Always smiling!', 'Love splashing near the water bowl!', 'Watch me blow the biggest bubble!']
    }
  },
  {
    id: 'aquatic_otter',
    category: 'aquatic',
    name: { zh: '贝壳海獭', en: 'Pebble' },
    breed: { zh: '海獭宝宝', en: 'Sea Otter' },
    description: {
      zh: '肚皮上总放着一块心爱小贝壳的海獭，睡觉时喜欢牵着手。',
      en: 'A sweet sea otter who carries a lucky shell and holds paws during naps.'
    },
    personality: 'gentle',
    rarity: 'uncommon',
    adoptPrice: 780,
    favoriteFoods: ['food_salmon_bento', 'food_shrimp_tempura', 'food_baked_fish'],
    favoriteToys: ['toy_lucky_shell', 'toy_plush_fish'],
    palette: {
      primary: '#a67d65',
      secondary: '#78533f',
      accent: '#f7e5d2',
      belly: '#f7e5d2',
      earInner: '#d49d8a',
      outline: '#2b1913',
      eye: '#241410',
      cheek: '#ff969e'
    },
    bodyStyle: 'aquatic_otter',
    quotes: {
      zh: ['看我找到的漂亮贝壳！送给你一半~', '三文鱼便当简直太幸福了。', '睡觉的时候要牵着手哦，不然会漂走哒。'],
      en: ['Look at my favorite seashell! Half for you~', 'Salmon bento is pure ocean bliss.', 'Hold my paw while napping so we don’t drift!']
    }
  },
  {
    id: 'aquatic_penguin',
    category: 'aquatic',
    name: { zh: '企鹅波波', en: 'Pingu' },
    breed: { zh: '帝企鹅宝宝', en: 'Baby Penguin' },
    description: {
      zh: '毛茸茸的灰色小企鹅，走起路来摇摇晃晃，最爱在地板上滑行。',
      en: 'A fuzzy baby penguin who waddles proudly and slides across wooden floors.'
    },
    personality: 'energetic',
    rarity: 'common',
    adoptPrice: 460,
    favoriteFoods: ['food_baked_fish', 'food_ice_cream_cone', 'food_tuna_can'],
    favoriteToys: ['toy_snow_ball', 'toy_plush_fish'],
    palette: {
      primary: '#798da8',
      secondary: '#374459',
      accent: '#ffffff',
      belly: '#ffffff',
      earInner: '#ffb347',
      outline: '#1a2030',
      eye: '#1c202e',
      cheek: '#ff96a8'
    },
    bodyStyle: 'aquatic_penguin',
    quotes: {
      zh: ['咻——地板滑行大成功！', '小鱼鱼在哪里？', '虽然是企鹅，但也喜欢软绵绵的床！'],
      en: ['Wheee—wooden floor belly slide!', 'Where are the tasty fishies?', 'Even penguins love plush beds!']
    }
  },
  {
    id: 'aquatic_seal',
    category: 'aquatic',
    name: { zh: '团子海豹', en: 'Mochi Seal' },
    breed: { zh: '竖琴海豹宝宝', en: 'Harp Seal Pup' },
    description: {
      zh: '像一颗雪白大糯米团子的海豹宝宝，鼓掌时发出啪啪的脆响。',
      en: 'A plump snow-white seal pup who claps his flippers whenever thrilled.'
    },
    personality: 'sleepy',
    rarity: 'epic',
    adoptPrice: 1550,
    favoriteFoods: ['food_tuna_can', 'food_milk_pudding', 'food_ice_cream_cone'],
    favoriteToys: ['toy_soccer_ball', 'toy_bubble_wand'],
    palette: {
      primary: '#f9fbff',
      secondary: '#d1dfed',
      accent: '#ffffff',
      belly: '#ffffff',
      earInner: '#f5b3c8',
      outline: '#273145',
      eye: '#1e2433',
      cheek: '#ff99b8'
    },
    bodyStyle: 'aquatic_seal',
    quotes: {
      zh: ['啪啪啪！给你鼓掌！', '我就这样摊在圆地毯上好啦…', '圆滚滚的才是可爱本尊！'],
      en: ['Clap clap clap! Cheering for you!', 'Just gonna loaf right here on the rug...', 'Maximum roundness achieved!']
    }
  }
];

export const PET_SPECIES_MAP: Record<string, PetSpecies> = Object.fromEntries(
  PET_SPECIES.map((p) => [p.id, p])
);
