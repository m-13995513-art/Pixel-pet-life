import { FishSpecies } from '../../types/game';
import { FoodCatchKind, GardenSpecial, GardenTileType, MoleKind } from '../../engine/arcadeLogic';

/**
 * Shared integer-snapped pixel-art drawing routines for all 9 mini-game canvases.
 * Zero blurry scaling and zero placeholder rectangles.
 */

export function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function drawPixelCloud(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, tint = '#ffffff') {
  const s = scale;
  px(ctx, x + 2 * s, y, 8 * s, 2 * s, tint);
  px(ctx, x, y + 2 * s, 14 * s, 4 * s, tint);
  px(ctx, x + 1 * s, y + 5 * s, 12 * s, 2 * s, '#e8f3ff');
}

export function drawPixelHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, unit: number, filled = true) {
  const u = unit;
  const x = Math.round(cx - 4 * u);
  const y = Math.round(cy - 3.5 * u);
  const fill = filled ? '#ff4e7d' : '#55406b';
  const hi = filled ? '#ff9ebb' : '#715b8c';
  const out = '#2d1538';
  // Outer silhouette
  px(ctx, x + u, y, 2 * u, u, out);
  px(ctx, x + 5 * u, y, 2 * u, u, out);
  px(ctx, x, y + u, 8 * u, 3 * u, out);
  px(ctx, x + u, y + 4 * u, 6 * u, u, out);
  px(ctx, x + 2 * u, y + 5 * u, 4 * u, u, out);
  px(ctx, x + 3 * u, y + 6 * u, 2 * u, u, out);
  // Inner body
  px(ctx, x + u, y + u, 2 * u, 2 * u, fill);
  px(ctx, x + 5 * u, y + u, 2 * u, 2 * u, fill);
  px(ctx, x + u, y + 2 * u, 6 * u, 2 * u, fill);
  px(ctx, x + 2 * u, y + 4 * u, 4 * u, u, fill);
  px(ctx, x + 3 * u, y + 5 * u, 2 * u, u, fill);
  px(ctx, x + u, y + u, u, u, hi);
}

export function drawPixelCoin(ctx: CanvasRenderingContext2D, cx: number, cy: number, u: number, spinPhase = 0) {
  const squeeze = Math.max(0.35, Math.abs(Math.cos(spinPhase)));
  const rx = Math.max(1, Math.round(4 * u * squeeze));
  const ry = Math.round(4 * u);
  px(ctx, cx - rx - u * 0.5, cy - ry, rx * 2 + u, ry * 2, '#5c3408');
  px(ctx, cx - rx, cy - ry + u * 0.6, rx * 2, ry * 2 - u * 1.2, '#ffd44d');
  px(ctx, cx - Math.max(1, rx * 0.4), cy - ry + u * 1.4, Math.max(1, rx * 0.8), ry * 2 - u * 2.8, '#fff4b0');
}

export function drawPixelFoodSprite(ctx: CanvasRenderingContext2D, kind: FoodCatchKind, cx: number, cy: number, u: number) {
  const x = Math.round(cx - 6 * u);
  const y = Math.round(cy - 6 * u);

  if (kind === 'apple') {
    px(ctx, x + 5 * u, y + u, 2 * u, 2 * u, '#6b3e1b');
    px(ctx, x + 7 * u, y + u, 3 * u, 2 * u, '#59c956');
    px(ctx, x + 2 * u, y + 3 * u, 8 * u, 7 * u, '#9e1c2b');
    px(ctx, x + u, y + 4 * u, 10 * u, 5 * u, '#eb3446');
    px(ctx, x + 2 * u, y + 3 * u, 8 * u, 6 * u, '#ff4757');
    px(ctx, x + 3 * u, y + 4 * u, 2 * u, 2 * u, '#ffa6b0');
  } else if (kind === 'cookie') {
    px(ctx, x + 2 * u, y + 2 * u, 8 * u, 8 * u, '#784619');
    px(ctx, x + u, y + 3 * u, 10 * u, 6 * u, '#e3a85b');
    px(ctx, x + 2 * u, y + 2 * u, 8 * u, 7 * u, '#f2c279');
    px(ctx, x + 3 * u, y + 4 * u, 2 * u, 2 * u, '#593014');
    px(ctx, x + 7 * u, y + 4 * u, 2 * u, 2 * u, '#593014');
    px(ctx, x + 5 * u, y + 7 * u, 2 * u, 2 * u, '#593014');
  } else if (kind === 'bone') {
    px(ctx, x + u, y + 3 * u, 3 * u, 6 * u, '#5c3f34');
    px(ctx, x + 8 * u, y + 3 * u, 3 * u, 6 * u, '#5c3f34');
    px(ctx, x + 2 * u, y + 4 * u, 8 * u, 4 * u, '#fff7ec');
    px(ctx, x + u, y + 3 * u, 2 * u, 2 * u, '#fff7ec');
    px(ctx, x + u, y + 7 * u, 2 * u, 2 * u, '#f0dec9');
    px(ctx, x + 9 * u, y + 3 * u, 2 * u, 2 * u, '#fff7ec');
    px(ctx, x + 9 * u, y + 7 * u, 2 * u, 2 * u, '#f0dec9');
  } else if (kind === 'fish') {
    px(ctx, x + u, y + 4 * u, 2 * u, 4 * u, '#2a6bb8');
    px(ctx, x + 3 * u, y + 3 * u, 7 * u, 6 * u, '#4aa3ff');
    px(ctx, x + 10 * u, y + 4 * u, u, 4 * u, '#4aa3ff');
    px(ctx, x + 4 * u, y + 6 * u, 5 * u, 2 * u, '#c9ecff');
    px(ctx, x + 8 * u, y + 4 * u, u, u, '#102447');
  } else if (kind === 'steak') {
    px(ctx, x + u, y + 3 * u, 10 * u, 7 * u, '#541818');
    px(ctx, x + 2 * u, y + 4 * u, 8 * u, 5 * u, '#d94848');
    px(ctx, x + 3 * u, y + 5 * u, 3 * u, 2 * u, '#ff9aa0');
    px(ctx, x + 7 * u, y + 5 * u, 2 * u, 2 * u, '#fff3e0');
  } else if (kind === 'golden_star') {
    px(ctx, x + 5 * u, y, 2 * u, 12 * u, '#8c5608');
    px(ctx, x, y + 5 * u, 12 * u, 2 * u, '#8c5608');
    px(ctx, x + 5 * u, y + u, 2 * u, 10 * u, '#ffd84d');
    px(ctx, x + u, y + 5 * u, 10 * u, 2 * u, '#ffd84d');
    px(ctx, x + 3 * u, y + 3 * u, 6 * u, 6 * u, '#ffe678');
    px(ctx, x + 4 * u, y + 4 * u, 2 * u, 2 * u, '#ffffff');
  } else {
    // chili_bomb
    px(ctx, x + 5 * u, y + u, 2 * u, 2 * u, '#ffd44d');
    px(ctx, x + 6 * u, y, 2 * u, u, '#ff4d4d');
    px(ctx, x + 2 * u, y + 3 * u, 8 * u, 8 * u, '#1a1126');
    px(ctx, x + 3 * u, y + 4 * u, 6 * u, 6 * u, '#3b284d');
    px(ctx, x + 4 * u, y + 5 * u, 2 * u, 2 * u, '#ff5959');
    px(ctx, x + 7 * u, y + 6 * u, 2 * u, 2 * u, '#ff944d');
  }
}

export function drawWovenBasket(ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number) {
  const x = Math.round(cx - w / 2);
  const y = Math.round(cy - h / 2);
  px(ctx, x - 3, y, w + 6, 6, '#5c3114');
  px(ctx, x, y + 2, w, 4, '#e09a4b');
  px(ctx, x + 4, y + 6, w - 8, h - 6, '#6e3a16');
  px(ctx, x + 7, y + 8, w - 14, h - 10, '#c87e34');
  // Weave pattern
  for (let wx = x + 10; wx < x + w - 12; wx += 10) {
    px(ctx, wx, y + 10, 5, 4, '#f0b869');
    px(ctx, wx + 4, y + 16, 5, 4, '#9b5822');
  }
}

export function drawPixelFish(
  ctx: CanvasRenderingContext2D,
  fish: FishSpecies,
  cx: number,
  cy: number,
  u: number,
  dir: 1 | -1 = 1,
  wobble = 0
) {
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  ctx.scale(dir, 1);

  const [body, belly, accent] = fish.colors;
  const tailY = Math.round(Math.sin(wobble) * u * 0.6);

  if (fish.shape === 'whale') {
    px(ctx, -10 * u, -2 * u + tailY, 3 * u, 4 * u, body);
    px(ctx, -7 * u, -4 * u, 13 * u, 8 * u, body);
    px(ctx, -5 * u, u, 10 * u, 3 * u, belly);
    px(ctx, 2 * u, -2 * u, 2 * u, 2 * u, '#1c1238');
    px(ctx, -u, -6 * u, 2 * u, 2 * u, accent);
  } else if (fish.shape === 'manta') {
    px(ctx, -9 * u, tailY, 4 * u, u, accent);
    px(ctx, -5 * u, -5 * u, 8 * u, 10 * u, body);
    px(ctx, -2 * u, -7 * u, 4 * u, 14 * u, body);
    px(ctx, -2 * u, -3 * u, 5 * u, 6 * u, belly);
    px(ctx, 2 * u, -2 * u, u, u, '#ffffff');
    px(ctx, 2 * u, u, u, u, '#ffffff');
  } else if (fish.shape === 'seahorse') {
    px(ctx, -2 * u, -6 * u, 5 * u, 4 * u, body);
    px(ctx, 3 * u, -5 * u, 3 * u, 2 * u, body);
    px(ctx, -2 * u, -2 * u, 4 * u, 7 * u, body);
    px(ctx, -4 * u, u + tailY, 2 * u, 3 * u, belly);
    px(ctx, -2 * u, 5 * u, 3 * u, 2 * u, body);
    px(ctx, u, -5 * u, u, u, accent);
  } else if (fish.shape === 'puffer') {
    px(ctx, -6 * u, -5 * u, 12 * u, 10 * u, body);
    px(ctx, -7 * u, -3 * u, 14 * u, 6 * u, body);
    px(ctx, -4 * u, u, 8 * u, 3 * u, belly);
    px(ctx, -9 * u, -u + tailY, 2 * u, 3 * u, accent);
    px(ctx, 2 * u, -2 * u, 2 * u, 2 * u, '#1c1238');
    // Spikes
    px(ctx, -3 * u, -7 * u, u, 2 * u, accent);
    px(ctx, 2 * u, -7 * u, u, 2 * u, accent);
  } else if (fish.shape === 'lantern') {
    px(ctx, -8 * u, -2 * u + tailY, 3 * u, 4 * u, accent);
    px(ctx, -5 * u, -4 * u, 9 * u, 8 * u, body);
    px(ctx, 4 * u, -6 * u, 3 * u, u, accent);
    px(ctx, 6 * u, -5 * u, 2 * u, 2 * u, belly); // Glowing lure!
    px(ctx, 1 * u, -2 * u, 2 * u, 2 * u, '#ffffff');
  } else if (fish.shape === 'koi') {
    px(ctx, -9 * u, -3 * u + tailY, 3 * u, 6 * u, belly);
    px(ctx, -6 * u, -4 * u, 11 * u, 8 * u, belly);
    px(ctx, -4 * u, -4 * u, 5 * u, 4 * u, body);
    px(ctx, 2 * u, -2 * u, 3 * u, 3 * u, body);
    px(ctx, 0, -6 * u, 3 * u, 2 * u, accent);
    px(ctx, 3 * u, -2 * u, u, u, '#1a1126');
  } else if (fish.shape === 'slim') {
    px(ctx, -9 * u, -2 * u + tailY, 3 * u, 4 * u, accent);
    px(ctx, -6 * u, -2 * u, 12 * u, 4 * u, body);
    px(ctx, -4 * u, 0, 9 * u, 2 * u, belly);
    px(ctx, 3 * u, -u, u, u, '#102447');
  } else {
    // round
    px(ctx, -8 * u, -3 * u + tailY, 3 * u, 6 * u, belly);
    px(ctx, -5 * u, -4 * u, 10 * u, 8 * u, body);
    px(ctx, -2 * u, -4 * u, 2 * u, 8 * u, belly);
    px(ctx, 2 * u, -2 * u, 2 * u, 2 * u, '#1a1126');
  }
  ctx.restore();
}

export function drawGardenTile(
  ctx: CanvasRenderingContext2D,
  type: GardenTileType,
  special: GardenSpecial,
  cx: number,
  cy: number,
  size: number,
  pulse = 0
) {
  const u = Math.max(2, Math.floor(size / 14));
  const x = Math.round(cx - 6 * u);
  const y = Math.round(cy - 6 * u);

  if (type === 'strawberry') {
    px(ctx, x + 3 * u, y + u, 6 * u, 2 * u, '#49ba4c');
    px(ctx, x + 2 * u, y + 3 * u, 8 * u, 6 * u, '#e83052');
    px(ctx, x + 3 * u, y + 9 * u, 6 * u, 2 * u, '#d41c40');
    px(ctx, x + 4 * u, y + 11 * u, 4 * u, u, '#a81230');
    px(ctx, x + 4 * u, y + 5 * u, u, u, '#fff2b0');
    px(ctx, x + 7 * u, y + 6 * u, u, u, '#fff2b0');
    px(ctx, x + 5 * u, y + 8 * u, u, u, '#fff2b0');
  } else if (type === 'carrot') {
    px(ctx, x + 5 * u, y + u, 3 * u, 3 * u, '#48c448');
    px(ctx, x + 3 * u, y + 4 * u, 6 * u, 4 * u, '#ff7b24');
    px(ctx, x + 4 * u, y + 8 * u, 4 * u, 3 * u, '#eb6112');
    px(ctx, x + 5 * u, y + 11 * u, 2 * u, u, '#c44606');
    px(ctx, x + 4 * u, y + 5 * u, 2 * u, u, '#ffd185');
  } else if (type === 'blossom') {
    px(ctx, x + 4 * u, y + u, 4 * u, 10 * u, '#ff85c0');
    px(ctx, x + u, y + 4 * u, 10 * u, 4 * u, '#ff85c0');
    px(ctx, x + 2 * u, y + 2 * u, 8 * u, 8 * u, '#ffb8dc');
    px(ctx, x + 4 * u, y + 4 * u, 4 * u, 4 * u, '#ffe052');
  } else if (type === 'leaf') {
    px(ctx, x + 4 * u, y + 2 * u, 6 * u, 6 * u, '#41c754');
    px(ctx, x + 2 * u, y + 4 * u, 6 * u, 6 * u, '#6ee36e');
    px(ctx, x + 3 * u, y + 8 * u, 2 * u, 3 * u, '#2a8f3a');
    px(ctx, x + 4 * u, y + 5 * u, 4 * u, u, '#d8ffd4');
  } else if (type === 'pineapple') {
    px(ctx, x + 4 * u, y + u, 4 * u, 3 * u, '#45ba54');
    px(ctx, x + 3 * u, y + 4 * u, 6 * u, 7 * u, '#f5b82e');
    px(ctx, x + 4 * u, y + 5 * u, 2 * u, 2 * u, '#ffe478');
    px(ctx, x + 7 * u, y + 7 * u, 2 * u, 2 * u, '#d98a18');
  } else {
    // dewdrop
    px(ctx, x + 5 * u, y + u, 2 * u, 3 * u, '#57c7ff');
    px(ctx, x + 3 * u, y + 4 * u, 6 * u, 6 * u, '#3da8ff');
    px(ctx, x + 4 * u, y + 10 * u, 4 * u, 2 * u, '#267bd4');
    px(ctx, x + 4 * u, y + 5 * u, 2 * u, 2 * u, '#d4f5ff');
  }

  if (special === 'row_clear') {
    const glow = pulse > 0 ? '#ffffff' : '#ffe866';
    px(ctx, cx - size * 0.42, cy - 2, size * 0.84, 4, glow);
  } else if (special === 'bomb') {
    ctx.strokeStyle = '#ffd44d';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.42 + Math.sin(pulse) * 2, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function drawMoleSprite(ctx: CanvasRenderingContext2D, kind: MoleKind, cx: number, cy: number, u: number, whacked: boolean) {
  const x = Math.round(cx - 6 * u);
  const y = Math.round(cy - 6 * u);

  if (kind === 'bomb') {
    px(ctx, x + 5 * u, y + u, 2 * u, 2 * u, '#ffd44d');
    px(ctx, x + 2 * u, y + 3 * u, 8 * u, 8 * u, '#291a38');
    px(ctx, x + 3 * u, y + 4 * u, 6 * u, 6 * u, '#4a3261');
    px(ctx, x + 4 * u, y + 6 * u, 2 * u, 2 * u, '#ff4d4d');
    px(ctx, x + 7 * u, y + 6 * u, 2 * u, 2 * u, '#ff4d4d');
    return;
  }

  const fur = kind === 'golden_bunny' ? '#ffd24d' : '#9c6239';
  const belly = kind === 'golden_bunny' ? '#fff4b8' : '#e6b892';

  if (kind === 'golden_bunny') {
    // Bunny ears
    px(ctx, x + 3 * u, y - u, 2 * u, 4 * u, fur);
    px(ctx, x + 7 * u, y - u, 2 * u, 4 * u, fur);
  } else {
    // Hardhat helmet
    px(ctx, x + 2 * u, y + u, 8 * u, 3 * u, '#ffc72c');
    px(ctx, x + u, y + 3 * u, 10 * u, u, '#e09b16');
  }

  px(ctx, x + 2 * u, y + 4 * u, 8 * u, 7 * u, fur);
  px(ctx, x + 3 * u, y + 7 * u, 6 * u, 4 * u, belly);
  // Eyes
  if (whacked) {
    px(ctx, x + 3 * u, y + 5 * u, 2 * u, u, '#2b173a');
    px(ctx, x + 7 * u, y + 5 * u, 2 * u, u, '#2b173a');
  } else {
    px(ctx, x + 4 * u, y + 5 * u, u, 2 * u, '#2b173a');
    px(ctx, x + 7 * u, y + 5 * u, u, 2 * u, '#2b173a');
  }
  // Cute nose
  px(ctx, x + 5 * u, y + 7 * u, 2 * u, u, '#ff6b9e');
}

export function drawWoodenMallet(ctx: CanvasRenderingContext2D, x: number, y: number, angleRad: number, scale = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(angleRad);
  ctx.scale(scale, scale);
  // Handle
  px(ctx, -4, 4, 8, 36, '#5e3214');
  px(ctx, -2, 6, 4, 32, '#c98042');
  // Mallet barrel head
  px(ctx, -24, -18, 48, 24, '#4d260e');
  px(ctx, -21, -15, 42, 18, '#b5682a');
  px(ctx, -19, -13, 38, 6, '#e0964f');
  px(ctx, -24, -14, 4, 16, '#ffd257');
  px(ctx, 20, -14, 4, 16, '#ffd257');
  ctx.restore();
}
