import { MiniGameId } from '../types/game';

export interface ArcadeGameMeta {
  id: MiniGameId;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  instructions: { zh: string; en: string };
  controls: { zh: string; en: string };
  bannerColor: string;
  accentColor: string;
}

export const ARCADE_GAMES: ArcadeGameMeta[] = [
  {
    id: 'fishing',
    title: { zh: '海滨钓鱼大冒险', en: 'Fishing Adventure' },
    subtitle: { zh: '海湾垂钓 · 鱼类图鉴', en: 'Seaside Cast & Reel' },
    instructions: {
      zh: '按住蓄力抛竿，出现“!”感叹号时快速提竿！收线阶段按住屏幕或空格键让绿区追随鱼儿，同时避免鱼线张力爆表。',
      en: 'Hold to cast! Tap when "!" flashes, then hold Space/Screen to keep the fish inside the green reel bar without snapping the line!'
    },
    controls: { zh: '长按/点击/空格抛竿与收线', en: 'Click / Hold / Space to Cast & Reel' },
    bannerColor: '#5cb8ff',
    accentColor: '#ff9457'
  },
  {
    id: 'food_catch',
    title: { zh: '美食接接乐', en: 'Food Catch' },
    subtitle: { zh: '厨房接食 · 连击加倍', en: 'Kitchen Basket Dash' },
    instructions: {
      zh: '拖动小宠、移动鼠标或按 ←/→ 键接住苹果、肉骨头、鲜鱼与黄金星愿糕，千万躲开喷火辣椒炸弹！',
      en: 'Slide or press A/D/Arrows to catch apples, bones, fish & golden treats while dodging spicy chili bombs!'
    },
    controls: { zh: '拖动 / 鼠标 / A·D·方向键', en: 'Drag / Mouse / A·D·Arrows' },
    bannerColor: '#ffb16e',
    accentColor: '#ff6f61'
  },
  {
    id: 'memory_match',
    title: { zh: '星夜记忆翻牌', en: 'Memory Match' },
    subtitle: { zh: '多关卡 · 萌宠配对', en: 'Twilight Pair Flip' },
    instructions: {
      zh: '翻开两张相同的萌宠或甜点卡牌完成消除，连续配对触发连击高分！通关自动升级更大棋盘。',
      en: 'Flip matching pixel pairs before time runs out! Chain consecutive matches for combo multipliers across 3 stages!'
    },
    controls: { zh: '点击或轻触卡牌翻面', en: 'Tap / Click cards to flip' },
    bannerColor: '#7a63cc',
    accentColor: '#ffd44d'
  },
  {
    id: 'jump_challenge',
    title: { zh: '城堡草原跳跃', en: 'Jump Challenge' },
    subtitle: { zh: '横版跑酷 · 二段跳', en: 'Castle Cliff Runner' },
    instructions: {
      zh: '点击屏幕或按 Space/↑ 跳跃（支持二段跳！），跳上浮空草台、收集金币与爱心，避开尖刺陷阱！',
      en: 'Tap or press Space/Up to jump (double-jump enabled!). Leap across platforms, grab coins & hearts, and avoid spikes!'
    },
    controls: { zh: '点击屏幕 / Space / ↑ 跳跃', en: 'Tap / Space / Up to Jump' },
    bannerColor: '#56c2ff',
    accentColor: '#69c964'
  },
  {
    id: 'pet_racing',
    title: { zh: '萌宠田径冲刺', en: 'Pet Racing' },
    subtitle: { zh: '四跑道 · 极速超越', en: 'Stadium Sprint Cup' },
    instructions: {
      zh: '倒计时结束立刻出发！按 ↑/↓ 切换跑道躲避水坑并踩上加速带，按 Space 或冲刺键消耗体力爆发加速！',
      en: 'Switch lanes (Up/Down or Lane buttons) to hit speed pads & dodge puddles, and press Sprint (Space) to surge ahead!'
    },
    controls: { zh: '↑/↓ 换道 · Space 冲刺', en: 'Up/Down Lanes · Space Sprint' },
    bannerColor: '#ff9657',
    accentColor: '#ffd44d'
  },
  {
    id: 'garden_match',
    title: { zh: '花园消消乐', en: 'Garden Match' },
    subtitle: { zh: '水果花朵 · 连锁特效', en: 'Blossom Tile Swap' },
    instructions: {
      zh: '点击相邻两个像素花果交换位置，凑成3个及以上消除！4连生成横排光波，5连生成花朵炸弹！',
      en: 'Swap adjacent pixel fruits & blossoms to match 3+! Match 4 for row-clear magic or 5 for a mega blossom bomb!'
    },
    controls: { zh: '点击或滑动交换相邻方块', en: 'Tap / Swipe adjacent tiles' },
    bannerColor: '#77cf6b',
    accentColor: '#ff78ad'
  },
  {
    id: 'rhythm_tap',
    title: { zh: '星光节奏舞会', en: 'Pet Dance' },
    subtitle: { zh: '舞台音符 · 狂热连击', en: 'Concert Rhythm Stage' },
    instructions: {
      zh: '音符落到判定线时点击对应方向键（或按 D/F/J/K 或方向键），攒满能量槽进入双倍得分 FEVER！',
      en: 'Hit the 4 neon arrows (or D/F/J/K / Arrow keys) in time with the beat to fill the Fever meter for 2x points!'
    },
    controls: { zh: 'D·F·J·K / 方向键 / 点击按键', en: 'D·F·J·K / Arrows / Tap Pads' },
    bannerColor: '#5f45b8',
    accentColor: '#ff66c4'
  },
  {
    id: 'maze_adventure',
    title: { zh: '花园迷宫寻宝', en: 'Maze Adventure' },
    subtitle: { zh: '钥匙开门 · 躲避甲虫', en: 'Hedge Treasure Quest' },
    instructions: {
      zh: '探索绿篱迷宫！收集金色钥匙打开锁住的栅栏门，躲开巡逻小甲虫，最终打开闪烁宝箱通关！',
      en: 'Navigate the pixel hedge maze, grab golden keys to unlock gates, dodge patrolling beetles, and reach the treasure chest!'
    },
    controls: { zh: 'WASD / 方向键 / 触控十字键', en: 'WASD / Arrows / Touch D-Pad' },
    bannerColor: '#69c964',
    accentColor: '#ffd44d'
  },
  {
    id: 'whack_a_mole',
    title: { zh: '草地打地鼠', en: 'Whack-a-Mole' },
    subtitle: { zh: '反应挑战 · 连击木槌', en: 'Meadow Mallet Bash' },
    instructions: {
      zh: '用大木槌敲击冒头的头盔地鼠和加分金兔兔！千万别敲到带刺的炸弹鼠哦！',
      en: 'Swing your wooden mallet at helmeted moles and golden bunnies! Avoid hitting spiky bomb moles!'
    },
    controls: { zh: '点击或轻触洞口（键盘 1-9）', en: 'Click / Tap holes (Keys 1-9)' },
    bannerColor: '#81d463',
    accentColor: '#d98a3b'
  }
];

export const ARCADE_GAME_MAP: Record<MiniGameId, ArcadeGameMeta> = Object.fromEntries(
  ARCADE_GAMES.map((g) => [g.id, g])
) as Record<MiniGameId, ArcadeGameMeta>;
