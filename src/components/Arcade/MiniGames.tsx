import React, { useEffect, useRef, useState } from 'react';
import { PET_SPECIES } from '../../data/pets';
import { FOOD_ITEMS } from '../../data/foods';
import { soundEngine } from '../../engine/audio';
import { getPetSpriteFrame } from '../../engine/pixelSprites';
import { Language, MiniGameId } from '../../types/game';
import { PixelSprite } from '../PixelSprite';

export interface MiniGameMeta {
  id: MiniGameId;
  title: { zh: string; en: string };
  instructions: { zh: string; en: string };
  color: string;
}

export const MINI_GAMES: MiniGameMeta[] = [
  {
    id: 'fishing',
    title: { zh: '猫咪钓鱼', en: 'Kitty Fishing' },
    instructions: {
      zh: '点击抛竿等待浮标出现“!”时迅速拉钩，保持指针在绿色区域即可钓起大鱼！',
      en: 'Cast your line, tap Hook when "!" pops, and tap/hold to keep the fish inside the green bar!'
    },
    color: '#6ec3ff'
  },
  {
    id: 'food_catch',
    title: { zh: '美食接接乐', en: 'Food Catch' },
    instructions: {
      zh: '左右滑动、移动鼠标或按 ←/→ 方向键接住美味零食，小心躲开辣椒炸弹！',
      en: 'Move left/right (touch, mouse, or A/D/Arrows) to catch treats and dodge spicy bombs!'
    },
    color: '#ff9666'
  },
  {
    id: 'ball_catch',
    title: { zh: '弹力接球', en: 'Ball Catch' },
    instructions: {
      zh: '移动小宠接住弹跳飞球，连续接球触发连击加倍得分！',
      en: 'Slide to catch bouncing balls before they drop. Build combos for bonus points!'
    },
    color: '#ff6b9e'
  },
  {
    id: 'memory_match',
    title: { zh: '记忆翻牌', en: 'Memory Match' },
    instructions: {
      zh: '翻开两张相同的萌宠或美食卡牌配对消除，通关自动升级更大棋盘！',
      en: 'Flip matching pairs of pets & treats. Clear boards to advance to larger stages!'
    },
    color: '#a878ff'
  },
  {
    id: 'jump_challenge',
    title: { zh: '屋顶跳跃', en: 'Jump Challenge' },
    instructions: {
      zh: '点击屏幕或按 Space/↑ 跳跃（支持二段跳！），躲开障碍物并收集金币！',
      en: 'Tap or press Space/Up to jump (double jump enabled!). Leap hurdles & grab coins!'
    },
    color: '#69c964'
  },
  {
    id: 'garden_match',
    title: { zh: '花园消消乐', en: 'Garden Match' },
    instructions: {
      zh: '点击相邻两个像素宝石交换位置，横竖连成3个及以上即可消除得分！',
      en: 'Tap two adjacent tiles to swap and match 3+ in a row or column!'
    },
    color: '#ffd44d'
  },
  {
    id: 'pet_racing',
    title: { zh: '萌宠冲刺赛', en: 'Pet Racing' },
    instructions: {
      zh: '快速点击“加速冲刺”或按 Space 充能奔跑，点击切换跑道躲避水坑！',
      en: 'Tap Sprint (or Space) to boost speed and switch lanes to dodge puddles!'
    },
    color: '#57c7ff'
  },
  {
    id: 'rhythm_tap',
    title: { zh: '节拍舞会', en: 'Rhythm Tap' },
    instructions: {
      zh: '音符落到判定线时按下 D / F / J / K 或点击对应音轨按钮！',
      en: 'Tap the 4 lanes (or D / F / J / K) when falling notes hit the target bar!'
    },
    color: '#e078ff'
  }
];

interface PlayableMiniGameProps {
  gameId: MiniGameId;
  speciesId: string;
  language: Language;
  highScore: number;
  onFinish: (score: number, coins: number, exp: number, won: boolean) => void;
  onExit: () => void;
}

export const PlayableMiniGame: React.FC<PlayableMiniGameProps> = ({
  gameId,
  speciesId,
  language,
  highScore,
  onFinish,
  onExit
}) => {
  const meta = MINI_GAMES.find((m) => m.id === gameId)!;
  const [phase, setPhase] = useState<'ready' | 'playing' | 'results'>('ready');
  const [lastResult, setLastResult] = useState<{ score: number; coins: number; exp: number; won: boolean } | null>(null);
  const [runNonce, setRunNonce] = useState(0);

  const handleComplete = (score: number, won: boolean) => {
    const coins = Math.max(25, Math.min(450, Math.round(score * 0.28) + (won ? 40 : 15)));
    const exp = Math.max(15, Math.min(90, Math.round(score * 0.06) + (won ? 20 : 10)));
    setLastResult({ score, coins, exp, won });
    setPhase('results');
    soundEngine.playAchievement();
    onFinish(score, coins, exp, won);
  };

  if (phase === 'ready') {
    return (
      <div className="pixel-card p-5 flex flex-col items-center text-center gap-3">
        <div
          className="w-16 h-16 rounded-xl border-2 border-[#3a2449] flex items-center justify-center"
          style={{ backgroundColor: meta.color }}
        >
          <PixelSprite kind="pet" id={speciesId} size={52} alt={meta.title[language]} />
        </div>
        <h3 className="text-lg font-bold text-[#352047]">{meta.title[language]}</h3>
        <p className="text-xs sm:text-sm text-[#5c4478] max-w-md">{meta.instructions[language]}</p>
        <div className="text-xs font-bold text-[#7d59a8] tabular-nums">
          {language === 'zh' ? '当前最高分' : 'High Score'}: {highScore}
        </div>
        <div className="flex gap-2 mt-1">
          <button
            type="button"
            onClick={onExit}
            className="pixel-btn pixel-btn-cream px-4 py-2 text-xs font-bold"
          >
            {language === 'zh' ? '返回大厅' : 'Back'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              setPhase('playing');
            }}
            className="pixel-btn pixel-btn-gold px-6 py-2 text-sm font-bold"
          >
            {language === 'zh' ? '开始挑战' : 'Start Game'}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results' && lastResult) {
    return (
      <div className="pixel-card p-5 flex flex-col items-center text-center gap-3" data-testid="minigame-results">
        <PixelSprite kind="ui" id="trophy" size={48} alt="Trophy" />
        <h3 className="text-lg font-bold text-[#352047]">
          {lastResult.won
            ? language === 'zh'
              ? '挑战大成功！'
              : 'Great Victory!'
            : language === 'zh'
            ? '游戏结束！'
            : 'Round Complete!'}
        </h3>
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          <div className="pixel-card p-2 bg-[#f5ecff]">
            <div className="text-[10px] text-[#6e5885] font-bold">{language === 'zh' ? '本局得分' : 'Score'}</div>
            <div className="text-base font-bold text-[#352047] tabular-nums">{lastResult.score}</div>
          </div>
          <div className="pixel-card p-2 bg-[#fff8dc]">
            <div className="text-[10px] text-[#8a5d14] font-bold">{language === 'zh' ? '获得金币' : 'Coins'}</div>
            <div className="text-base font-bold text-[#d4821c] tabular-nums">+{lastResult.coins}</div>
          </div>
          <div className="pixel-card p-2 bg-[#eefce9]">
            <div className="text-[10px] text-[#2c7a36] font-bold">EXP</div>
            <div className="text-base font-bold text-[#3d8f44] tabular-nums">+{lastResult.exp}</div>
          </div>
        </div>
        <div className="flex gap-2 mt-2">
          <button
            type="button"
            onClick={onExit}
            className="pixel-btn pixel-btn-cream px-4 py-2 text-xs font-bold"
          >
            {language === 'zh' ? '返回大厅' : 'Arcade Hub'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunNonce((n) => n + 1);
              setPhase('playing');
            }}
            className="pixel-btn pixel-btn-gold px-5 py-2 text-xs font-bold"
          >
            {language === 'zh' ? '再来一局' : 'Play Again'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div key={runNonce} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#5c4478]">{meta.title[language]}</span>
        <button
          type="button"
          onClick={onExit}
          className="pixel-btn pixel-btn-cream px-2.5 py-1 text-xs font-bold"
        >
          {language === 'zh' ? '退出' : 'Quit'}
        </button>
      </div>

      {gameId === 'food_catch' && (
        <CatcherGame mode="food" speciesId={speciesId} language={language} onComplete={handleComplete} />
      )}
      {gameId === 'ball_catch' && (
        <CatcherGame mode="ball" speciesId={speciesId} language={language} onComplete={handleComplete} />
      )}
      {gameId === 'memory_match' && (
        <MemoryMatchGame language={language} onComplete={handleComplete} />
      )}
      {gameId === 'jump_challenge' && (
        <JumpChallengeGame speciesId={speciesId} language={language} onComplete={handleComplete} />
      )}
      {gameId === 'fishing' && (
        <FishingGame speciesId={speciesId} language={language} onComplete={handleComplete} />
      )}
      {gameId === 'garden_match' && (
        <GardenMatchGame language={language} onComplete={handleComplete} />
      )}
      {gameId === 'pet_racing' && (
        <PetRacingGame speciesId={speciesId} language={language} onComplete={handleComplete} />
      )}
      {gameId === 'rhythm_tap' && (
        <RhythmTapGame language={language} onComplete={handleComplete} />
      )}
    </div>
  );
};

/* =========================================================================
 * 1 & 2. FOOD CATCH & BALL CATCH
 * ========================================================================= */
const CatcherGame: React.FC<{
  mode: 'food' | 'ball';
  speciesId: string;
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ mode, speciesId, language, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hud, setHud] = useState({ score: 0, lives: 3, time: 35, combo: 0 });
  const doneRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = 400;
    const H = 260;

    let petX = W / 2;
    let score = 0;
    let lives = 3;
    let time = 35;
    let combo = 0;
    const keys = new Set<string>();
    const items: { x: number; y: number; vx: number; vy: number; kind: 'good' | 'gold' | 'bad' }[] = [];
    let spawnTimer = 0;

    const onKeyDown = (e: KeyboardEvent) => keys.add(e.key);
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key);
    const onBlur = () => keys.clear();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    const handlePointer = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      petX = Math.max(24, Math.min(W - 24, ((clientX - rect.left) / rect.width) * W));
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.buttons > 0 || e.pointerType === 'mouse') handlePointer(e.clientX);
    };
    const onPointerDown = (e: PointerEvent) => handlePointer(e.clientX);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);

    let last = performance.now();
    let raf = 0;
    let hudTick = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (doneRef.current) return;

      time -= dt;
      if (time <= 0 || lives <= 0) {
        doneRef.current = true;
        onComplete(score, lives > 0 && score >= 120);
        return;
      }

      const speed = 260;
      if (keys.has('ArrowLeft') || keys.has('a') || keys.has('A')) petX -= speed * dt;
      if (keys.has('ArrowRight') || keys.has('d') || keys.has('D')) petX += speed * dt;
      petX = Math.max(24, Math.min(W - 24, petX));

      const difficulty = 1 + (35 - time) / 22;
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTimer = Math.max(0.28, 0.72 / difficulty);
        const r = Math.random();
        const kind = mode === 'food' && r < 0.2 ? 'bad' : r > 0.85 ? 'gold' : 'good';
        items.push({
          x: 24 + Math.random() * (W - 48),
          y: -12,
          vx: mode === 'ball' ? (Math.random() - 0.5) * 90 : 0,
          vy: (95 + Math.random() * 55) * difficulty,
          kind
        });
      }

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.x += it.vx * dt;
        it.y += it.vy * dt;
        if (it.x < 14 || it.x > W - 14) it.vx *= -1;

        if (Math.abs(it.x - petX) < 28 && it.y >= H - 52 && it.y <= H - 14) {
          if (it.kind === 'bad') {
            lives -= 1;
            combo = 0;
            soundEngine.playNote(180);
          } else {
            combo += 1;
            const pts = (it.kind === 'gold' ? 35 : 15) + Math.min(20, combo * 2);
            score += pts;
            soundEngine.playCoin();
          }
          items.splice(i, 1);
          continue;
        }
        if (it.y > H + 12) {
          if (mode === 'ball' && it.kind !== 'bad') {
            lives -= 1;
            combo = 0;
          }
          items.splice(i, 1);
        }
      }

      hudTick += dt;
      if (hudTick >= 0.1) {
        hudTick = 0;
        setHud({ score, lives, time: Math.ceil(time), combo });
      }

      // Draw
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = mode === 'food' ? '#9be0ff' : '#d6c2ff';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = mode === 'food' ? '#7fd668' : '#7351a3';
      ctx.fillRect(0, H - 30, W, 30);

      for (const it of items) {
        ctx.fillStyle = '#2b1b38';
        ctx.fillRect(Math.round(it.x - 9), Math.round(it.y - 9), 18, 18);
        ctx.fillStyle =
          it.kind === 'bad' ? '#eb3b50' : it.kind === 'gold' ? '#ffd84d' : mode === 'food' ? '#ff9466' : '#57c7ff';
        ctx.fillRect(Math.round(it.x - 7), Math.round(it.y - 7), 14, 14);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(it.x - 4), Math.round(it.y - 4), 4, 4);
      }

      const frame = Math.floor(now / 180) % 4;
      const spr = getPetSpriteFrame(speciesId, 'teen', 'run', frame, false);
      ctx.drawImage(spr, Math.round(petX - 24), H - 64, 48, 48);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mode, speciesId, onComplete]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '得分' : 'Score'}: {hud.score}</span>
        <span>{language === 'zh' ? '连击' : 'Combo'}: ×{hud.combo}</span>
        <span>♥ {hud.lives}</span>
        <span>{hud.time}s</span>
      </div>
      <canvas
        ref={canvasRef}
        width={400}
        height={260}
        className="w-full max-w-[440px] rounded-lg border-3 border-[#3a2449] pixelated touch-none cursor-ew-resize"
      />
    </div>
  );
};

/* =========================================================================
 * 3. MEMORY MATCH
 * ========================================================================= */
const MemoryMatchGame: React.FC<{
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ language, onComplete }) => {
  const [stage, setStage] = useState(1);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [cards, setCards] = useState<{ uid: number; itemId: string; kind: 'pet' | 'food'; flipped: boolean; matched: boolean }[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const lockRef = useRef(false);

  const buildDeck = (st: number) => {
    const pairCount = st === 1 ? 6 : 8;
    const pool = [
      ...PET_SPECIES.slice(0, 5).map((p) => ({ itemId: p.id, kind: 'pet' as const })),
      ...FOOD_ITEMS.slice(0, 5).map((f) => ({ itemId: f.id, kind: 'food' as const }))
    ].slice(0, pairCount);
    const deck = [...pool, ...pool]
      .sort(() => Math.random() - 0.5)
      .map((c, idx) => ({ uid: idx, itemId: c.itemId, kind: c.kind, flipped: false, matched: false }));
    setCards(deck);
    setPicked([]);
    lockRef.current = false;
  };

  useEffect(() => {
    buildDeck(1);
  }, []);

  const flipCard = (idx: number) => {
    if (lockRef.current) return;
    if (cards[idx].flipped || cards[idx].matched) return;
    soundEngine.playUiClick();

    const next = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const nextPicked = [...picked, idx];
    setCards(next);
    setPicked(nextPicked);

    if (nextPicked.length === 2) {
      setMoves((m) => m + 1);
      lockRef.current = true;
      const [a, b] = nextPicked;
      if (next[a].itemId === next[b].itemId) {
        soundEngine.playCoin();
        setTimeout(() => {
          const matched = next.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c));
          const nextScore = score + 40;
          setScore(nextScore);
          setCards(matched);
          setPicked([]);
          lockRef.current = false;
          if (matched.every((c) => c.matched)) {
            if (stage < 2) {
              setStage(2);
              buildDeck(2);
            } else {
              onComplete(nextScore + Math.max(0, 120 - moves * 4), true);
            }
          }
        }, 300);
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setPicked([]);
          lockRef.current = false;
        }, 650);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '关卡' : 'Stage'} {stage}/2</span>
        <span>{language === 'zh' ? '步数' : 'Moves'}: {moves}</span>
        <span>{language === 'zh' ? '得分' : 'Score'}: {score}</span>
      </div>
      <div className="grid grid-cols-4 gap-2 w-full max-w-sm">
        {cards.map((c, idx) => (
          <button
            key={c.uid}
            type="button"
            onClick={() => flipCard(idx)}
            className={`pixel-btn h-16 flex items-center justify-center ${
              c.matched
                ? 'bg-[#d8f8d4]'
                : c.flipped
                ? 'bg-white'
                : 'bg-[#7d59a8] text-[#ffd84d]'
            }`}
          >
            {c.flipped || c.matched ? (
              <PixelSprite kind={c.kind} id={c.itemId} size={40} alt={c.itemId} />
            ) : (
              <span className="text-lg font-pixel font-bold">?</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
 * 4. JUMP CHALLENGE (Endless Runner with double-jump + coyote time)
 * ========================================================================= */
const JumpChallengeGame: React.FC<{
  speciesId: string;
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ speciesId, language, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hud, setHud] = useState({ score: 0, dist: 0 });
  const doneRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = 400;
    const H = 220;
    const groundY = H - 36;

    let petY = groundY;
    let vy = 0;
    let jumpsLeft = 2;
    let coyote = 0;
    let score = 0;
    let dist = 0;
    let speed = 165;
    let spawnTimer = 0.8;
    const obs: { x: number; w: number; h: number; type: 'box' | 'coin' }[] = [];

    const triggerJump = () => {
      if (doneRef.current) return;
      if (petY >= groundY - 2 || coyote > 0 || jumpsLeft > 0) {
        vy = -310;
        jumpsLeft = Math.max(0, jumpsLeft - 1);
        coyote = 0;
        soundEngine.playNote(540);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    canvas.addEventListener('pointerdown', triggerJump);

    let last = performance.now();
    let raf = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (doneRef.current) return;

      speed = Math.min(310, speed + dt * 4.5);
      dist += speed * dt * 0.08;

      if (petY < groundY) {
        vy += 860 * dt;
        petY += vy * dt;
        coyote = Math.max(0, coyote - dt);
        if (petY >= groundY) {
          petY = groundY;
          vy = 0;
          jumpsLeft = 2;
        }
      } else {
        coyote = 0.1;
      }

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTimer = 0.85 + Math.random() * 0.7;
        const isCoin = Math.random() < 0.45;
        obs.push({
          x: W + 20,
          w: isCoin ? 14 : 18,
          h: isCoin ? 14 : 20 + Math.random() * 14,
          type: isCoin ? 'coin' : 'box'
        });
      }

      for (let i = obs.length - 1; i >= 0; i--) {
        const o = obs[i];
        o.x -= speed * dt;
        const oY = o.type === 'coin' ? groundY - 52 : groundY - o.h;
        if (Math.abs(o.x - 68) < 18 && petY > oY - 22 && petY - 34 < oY + o.h) {
          if (o.type === 'coin') {
            score += 25;
            soundEngine.playCoin();
            obs.splice(i, 1);
            continue;
          } else {
            doneRef.current = true;
            const total = Math.round(score + dist);
            onComplete(total, total >= 160);
            return;
          }
        }
        if (o.x < -30) obs.splice(i, 1);
      }

      setHud({ score: Math.round(score + dist), dist: Math.round(dist) });

      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#9cd9ff';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#69c964';
      ctx.fillRect(0, groundY, W, 36);

      for (const o of obs) {
        if (o.type === 'coin') {
          ctx.fillStyle = '#ffd84d';
          ctx.fillRect(Math.round(o.x - 7), Math.round(groundY - 52), 14, 14);
        } else {
          ctx.fillStyle = '#8f5232';
          ctx.fillRect(Math.round(o.x - o.w / 2), Math.round(groundY - o.h), o.w, o.h);
        }
      }

      const spr = getPetSpriteFrame(speciesId, 'teen', petY < groundY ? 'happy' : 'run', Math.floor(now / 120) % 4);
      ctx.drawImage(spr, 46, Math.round(petY - 40), 44, 44);

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('pointerdown', triggerJump);
    };
  }, [speciesId, onComplete]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '距离' : 'Dist'}: {hud.dist}m</span>
        <span>{language === 'zh' ? '得分' : 'Score'}: {hud.score}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={400}
        height={220}
        className="w-full max-w-[440px] rounded-lg border-3 border-[#3a2449] pixelated touch-none cursor-pointer"
      />
    </div>
  );
};

/* =========================================================================
 * 5. KITTY FISHING (Matches reference mini-game card!)
 * ========================================================================= */
const FishingGame: React.FC<{
  speciesId: string;
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ speciesId, language, onComplete }) => {
  const [stage, setStage] = useState<'idle' | 'waiting' | 'bite' | 'reeling'>('idle');
  const [fishCaught, setFishCaught] = useState(0);
  const [score, setScore] = useState(0);
  const [castsLeft, setCastsLeft] = useState(5);
  const [meter, setMeter] = useState(50);
  const [progress, setProgress] = useState(30);
  const [banner, setBanner] = useState('');

  useEffect(() => {
    if (stage !== 'waiting') return;
    const t = setTimeout(() => {
      setStage('bite');
      soundEngine.playNote(880);
    }, 1000 + Math.random() * 1400);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'reeling') return;
    const interval = setInterval(() => {
      setMeter((m) => Math.max(0, m - 4.5));
      setProgress((p) => {
        const next = p + (meter >= 30 && meter <= 75 ? 4.5 : -2.5);
        if (next >= 100) {
          const pts = 65 + Math.floor(Math.random() * 45);
          const nextScore = score + pts;
          const nextFish = fishCaught + 1;
          setScore(nextScore);
          setFishCaught(nextFish);
          soundEngine.playCoin();
          setBanner(language === 'zh' ? `钓到了！+${pts}分` : `Caught a fish! +${pts}`);
          if (castsLeft <= 1) {
            onComplete(nextScore, nextFish >= 2);
          } else {
            setCastsLeft((c) => c - 1);
            setStage('idle');
          }
        } else if (next <= 0) {
          setBanner(language === 'zh' ? '鱼儿逃跑了…' : 'It slipped away...');
          if (castsLeft <= 1) {
            onComplete(score, fishCaught >= 2);
          } else {
            setCastsLeft((c) => c - 1);
            setStage('idle');
          }
        }
        return Math.max(0, Math.min(100, next));
      });
    }, 90);
    return () => clearInterval(interval);
  }, [stage, meter, score, fishCaught, castsLeft, language, onComplete]);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '渔获' : 'Fish'}: {fishCaught}</span>
        <span>{language === 'zh' ? '剩余次数' : 'Casts'}: {castsLeft}</span>
        <span>{language === 'zh' ? '得分' : 'Score'}: {score}</span>
      </div>

      {/* Scenic Pixel Dock */}
      <div className="relative w-full max-w-[420px] h-44 rounded-lg border-3 border-[#3a2449] overflow-hidden bg-gradient-to-b from-[#8ce0ff] via-[#b8f0ff] to-[#4fa4e8]">
        {/* Wooden pier */}
        <div className="absolute left-0 bottom-10 w-36 h-12 bg-[#b57445] border-t-3 border-r-3 border-[#3a2449]" />
        <div className="absolute left-12 bottom-16">
          <PixelSprite kind="pet" id={speciesId} size={52} alt="Fisher" />
        </div>
        {/* Fishing rod & bobber */}
        <div className="absolute left-24 bottom-24 w-24 h-0.5 bg-[#4a2b19] -rotate-12 origin-left" />
        {stage !== 'idle' && (
          <div
            className={`absolute right-24 bottom-8 w-4 h-4 rounded-full border-2 border-[#251335] ${
              stage === 'bite' ? 'bg-[#ff4d6d] animate-bounce' : 'bg-[#ffd84d]'
            }`}
          />
        )}
        {stage === 'bite' && (
          <div className="absolute right-24 bottom-16 px-2 py-0.5 rounded bg-[#ff4d6d] text-white text-sm font-bold border-2 border-[#251335]">
            !
          </div>
        )}
        {banner && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded bg-white/95 border-2 border-[#3a2449] text-xs font-bold text-[#352047]">
            {banner}
          </div>
        )}
      </div>

      {stage === 'reeling' && (
        <div className="w-full max-w-sm space-y-1.5">
          <div className="relative h-5 bg-[#e3d6f7] border-2 border-[#3a2449] rounded overflow-hidden">
            <div className="absolute inset-y-0 left-[30%] w-[45%] bg-[#7be072]/60" />
            <div
              className="absolute inset-y-0 w-3 bg-[#ff4d79] border-x border-[#251335]"
              style={{ left: `${meter}%` }}
            />
          </div>
          <div className="h-3 bg-[#352047] rounded overflow-hidden">
            <div className="h-full bg-[#ffd84d]" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {stage === 'idle' && (
          <button
            type="button"
            onClick={() => {
              setBanner('');
              setStage('waiting');
              soundEngine.playUiClick();
            }}
            className="pixel-btn pixel-btn-gold px-6 py-2 text-sm font-bold"
          >
            {language === 'zh' ? '抛竿垂钓' : 'Cast Line'}
          </button>
        )}
        {stage === 'waiting' && (
          <div className="text-xs font-bold text-[#5c4478] py-2">
            {language === 'zh' ? '耐心等待鱼儿咬钩…' : 'Waiting for a bite...'}
          </div>
        )}
        {stage === 'bite' && (
          <button
            type="button"
            onClick={() => {
              setMeter(50);
              setProgress(35);
              setStage('reeling');
            }}
            className="pixel-btn pixel-btn-green px-6 py-2 text-sm font-bold"
          >
            {language === 'zh' ? '快拉钩！' : 'Hook Now!'}
          </button>
        )}
        {stage === 'reeling' && (
          <button
            type="button"
            onClick={() => {
              setMeter((m) => Math.min(95, m + 16));
              soundEngine.playUiClick();
            }}
            className="pixel-btn pixel-btn-gold px-6 py-2 text-sm font-bold"
          >
            {language === 'zh' ? '收线！(连点保持绿区)' : 'Reel! (Tap to keep in green)'}
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
 * 6. GARDEN MATCH (6x6 Match-3)
 * ========================================================================= */
const TILE_COLORS = ['#ff6699', '#ffd84d', '#69c964', '#57c7ff', '#a878ff'];

const GardenMatchGame: React.FC<{
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ language, onComplete }) => {
  const [board, setBoard] = useState<number[]>(() =>
    Array.from({ length: 36 }, () => Math.floor(Math.random() * TILE_COLORS.length))
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(14);
  const [score, setScore] = useState(0);

  const resolveMatches = (grid: number[]): { next: number[]; cleared: number } => {
    const matched = new Set<number>();
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        const i = r * 6 + c;
        if (grid[i] === grid[i + 1] && grid[i] === grid[i + 2]) {
          matched.add(i);
          matched.add(i + 1);
          matched.add(i + 2);
        }
      }
    }
    for (let c = 0; c < 6; c++) {
      for (let r = 0; r < 4; r++) {
        const i = r * 6 + c;
        if (grid[i] === grid[i + 6] && grid[i] === grid[i + 12]) {
          matched.add(i);
          matched.add(i + 6);
          matched.add(i + 12);
        }
      }
    }
    const next = [...grid];
    matched.forEach((idx) => {
      next[idx] = Math.floor(Math.random() * TILE_COLORS.length);
    });
    return { next, cleared: matched.size };
  };

  const handleTileClick = (idx: number) => {
    if (selected === null) {
      setSelected(idx);
      soundEngine.playUiClick();
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }
    const dr = Math.abs(Math.floor(selected / 6) - Math.floor(idx / 6));
    const dc = Math.abs((selected % 6) - (idx % 6));
    if (dr + dc !== 1) {
      setSelected(idx);
      return;
    }

    const swapped = [...board];
    const tmp = swapped[selected];
    swapped[selected] = swapped[idx];
    swapped[idx] = tmp;

    const { next, cleared } = resolveMatches(swapped);
    const gained = cleared > 0 ? cleared * 15 : 5;
    const nextScore = score + gained;
    const nextMoves = moves - 1;

    if (cleared > 0) soundEngine.playCoin();
    setBoard(next);
    setSelected(null);
    setScore(nextScore);
    setMoves(nextMoves);

    if (nextMoves <= 0) {
      onComplete(nextScore, nextScore >= 180);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '剩余步数' : 'Moves'}: {moves}</span>
        <span>{language === 'zh' ? '得分' : 'Score'}: {score}</span>
      </div>
      <div className="grid grid-cols-6 gap-1.5 bg-[#e3d6f7] p-2 rounded-lg border-3 border-[#3a2449]">
        {board.map((colorIdx, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleTileClick(i)}
            className={`w-10 h-10 rounded-md border-2 border-[#3a2449] transition-transform ${
              selected === i ? 'scale-110 ring-2 ring-white' : ''
            }`}
            style={{ backgroundColor: TILE_COLORS[colorIdx] }}
            aria-label={`Tile ${i}`}
          />
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
 * 7. PET RACING
 * ========================================================================= */
const PetRacingGame: React.FC<{
  speciesId: string;
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ speciesId, language, onComplete }) => {
  const [pos, setPos] = useState([0, 0, 0]);
  const [stamina, setStamina] = useState(100);
  const doneRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (doneRef.current) return;
      setStamina((s) => Math.min(100, s + 3));
      setPos((prev) => {
        const next = [
          prev[0] + 1.2,
          prev[1] + 2.3 + Math.random() * 1.6,
          prev[2] + 2.1 + Math.random() * 1.5
        ];
        if (next[0] >= 100 || next[1] >= 100 || next[2] >= 100) {
          doneRef.current = true;
          const rank =
            (next[0] >= next[1] ? 0 : 1) + (next[0] >= next[2] ? 0 : 1) + 1;
          const score = rank === 1 ? 260 : rank === 2 ? 170 : 100;
          setTimeout(() => onComplete(score, rank === 1), 200);
        }
        return next;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [onComplete]);

  const boost = () => {
    if (doneRef.current || stamina < 15) return;
    soundEngine.playUiClick();
    setStamina((s) => s - 15);
    setPos((prev) => [Math.min(100, prev[0] + 8), prev[1], prev[2]]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        boost();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const racers = [
    { id: speciesId, label: language === 'zh' ? '你' : 'You', pct: pos[0] },
    { id: 'dog_corgi', label: 'Toastie', pct: pos[1] },
    { id: 'cat_orange', label: 'Marmalade', pct: pos[2] }
  ];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-full space-y-2 bg-[#72c468] p-3 rounded-lg border-3 border-[#3a2449]">
        {racers.map((r) => (
          <div key={r.label} className="relative h-11 bg-[#a8e69a] border-2 border-[#3a2449] rounded flex items-center px-2">
            <div className="absolute right-2 inset-y-0 w-1.5 bg-[#ffd84d]" />
            <div
              className="absolute flex items-center gap-1 transition-all duration-100"
              style={{ left: `calc(${Math.min(86, r.pct)}% )` }}
            >
              <PixelSprite kind="pet" id={r.id} size={34} alt={r.label} />
              <span className="text-[10px] font-bold bg-white/85 px-1 rounded">{r.label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 w-full max-w-sm">
        <div className="flex-1 h-4 bg-[#e3d6f7] border-2 border-[#3a2449] rounded overflow-hidden">
          <div className="h-full bg-[#57c7ff]" style={{ width: `${stamina}%` }} />
        </div>
        <button type="button" onClick={boost} className="pixel-btn pixel-btn-gold px-5 py-2 text-sm font-bold">
          {language === 'zh' ? '冲刺！(Space)' : 'Sprint! (Space)'}
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
 * 8. RHYTHM TAP
 * ========================================================================= */
const LANE_KEYS = ['d', 'f', 'j', 'k'];
const LANE_FREQS = [523.25, 587.33, 659.25, 783.99];
const LANE_COLORS = ['#ff6b9e', '#ffd84d', '#69c964', '#57c7ff'];

const RhythmTapGame: React.FC<{
  language: Language;
  onComplete: (score: number, won: boolean) => void;
}> = ({ language, onComplete }) => {
  const [notes, setNotes] = useState<{ id: number; lane: number; y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const nextId = useRef(1);
  const doneRef = useRef(false);

  useEffect(() => {
    const tick = setInterval(() => {
      if (doneRef.current) return;
      setTimeLeft((t) => {
        if (t <= 0.1) {
          doneRef.current = true;
          onComplete(score, score >= 140);
          return 0;
        }
        return Math.round((t - 0.08) * 10) / 10;
      });
      setNotes((prev) => {
        const moved = prev.map((n) => ({ ...n, y: n.y + 4.2 })).filter((n) => n.y <= 104);
        if (Math.random() < 0.22) {
          moved.push({ id: nextId.current++, lane: Math.floor(Math.random() * 4), y: 0 });
        }
        return moved;
      });
    }, 80);
    return () => clearInterval(tick);
  }, [score, onComplete]);

  const hitLane = (lane: number) => {
    soundEngine.playNote(LANE_FREQS[lane]);
    setNotes((prev) => {
      const idx = prev.findIndex((n) => n.lane === lane && n.y >= 68 && n.y <= 98);
      if (idx === -1) {
        setCombo(0);
        return prev;
      }
      setCombo((c) => c + 1);
      setScore((s) => s + 25);
      return prev.filter((_, i) => i !== idx);
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idx = LANE_KEYS.indexOf(e.key.toLowerCase());
      if (idx !== -1) hitLane(idx);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center justify-between w-full text-xs font-bold bg-[#f3ebff] border-2 border-[#3a2449] rounded px-3 py-1 tabular-nums">
        <span>{language === 'zh' ? '得分' : 'Score'}: {score}</span>
        <span>{language === 'zh' ? '连击' : 'Combo'}: ×{combo}</span>
        <span>{Math.ceil(timeLeft)}s</span>
      </div>
      <div className="relative w-full max-w-sm h-48 bg-[#2e1e47] border-3 border-[#3a2449] rounded-lg overflow-hidden grid grid-cols-4">
        <div className="absolute inset-x-0 bottom-6 h-5 bg-white/20 border-y border-white/40 pointer-events-none" />
        {[0, 1, 2, 3].map((lane) => (
          <div key={lane} className="relative border-r border-white/10 last:border-r-0">
            {notes
              .filter((n) => n.lane === lane)
              .map((n) => (
                <div
                  key={n.id}
                  className="absolute left-2 right-2 h-4 rounded border-2 border-[#251335]"
                  style={{ top: `${n.y}%`, backgroundColor: LANE_COLORS[lane] }}
                />
              ))}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 w-full max-w-sm">
        {[0, 1, 2, 3].map((lane) => (
          <button
            key={lane}
            type="button"
            onClick={() => hitLane(lane)}
            className="pixel-btn py-2.5 text-sm font-pixel font-bold text-[#251335]"
            style={{ backgroundColor: LANE_COLORS[lane] }}
          >
            {LANE_KEYS[lane].toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
};
