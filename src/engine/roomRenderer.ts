import { FURNITURE_MAP, THEME_MAP } from '../data/furniture';
import { PET_SPECIES_MAP } from '../data/pets';
import {
  OwnedPet,
  PetAnimState,
  PlacedFurniture,
  RoomLightingPreset,
  RoomTheme
} from '../types/game';
import {
  drawEquippedFashionOverlay,
  getPetSpriteFrame
} from './pixelSprites';
import { ROOM_FLOOR_ROWS, ROOM_GRID_COLS, ROOM_WALL_ROWS } from './petSimulation';

export const CANVAS_W = 480;
export const CANVAS_H = 270;

// Room geometry inside logical 480x270 canvas
export const WALL_TOP_Y = 0;
export const WALL_HEIGHT = 128; // y: 0..128
export const FLOOR_TOP_Y = 128;
export const FLOOR_HEIGHT = 142; // y: 128..270

export const CELL_W = CANVAS_W / ROOM_GRID_COLS; // 30px
export const FLOOR_CELL_H = FLOOR_HEIGHT / ROOM_FLOOR_ROWS; // ~20.28px
export const WALL_CELL_H = (WALL_HEIGHT - 16) / ROOM_WALL_ROWS; // 28px

export interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  kind: 'heart' | 'zzz' | 'bubble' | 'sparkle' | 'note' | 'crumb';
  color: string;
}

export interface RoomSimState {
  petX: number; // logical 0..480
  petY: number; // logical FLOOR_TOP_Y..255
  targetX: number;
  targetY: number;
  facingRight: boolean;
  animState: PetAnimState;
  stateTimer: number;
  walkCooldown: number;
  blinkTimer: number;
  isBlinking: boolean;
  speechText: string | null;
  speechTimer: number;
  actionLockTimer: number;
  particles: FloatingParticle[];
  activeFurnEffect?: {
    uid: string;
    kind: 'spin' | 'splash' | 'glow' | 'bounce';
    timer: number;
  } | null;
}

export function createInitialRoomSimState(): RoomSimState {
  return {
    petX: 198,
    petY: 206,
    targetX: 198,
    targetY: 206,
    facingRight: true,
    animState: 'sit',
    stateTimer: 3.5,
    walkCooldown: 2.5,
    blinkTimer: 2.2,
    isBlinking: false,
    speechText: null,
    speechTimer: 0,
    actionLockTimer: 0,
    particles: [],
    activeFurnEffect: null
  };
}

export function spawnParticles(
  sim: RoomSimState,
  x: number,
  y: number,
  kind: FloatingParticle['kind'],
  count: number = 5
) {
  const palette: Record<FloatingParticle['kind'], string> = {
    heart: '#ff6699',
    zzz: '#b8d8ff',
    bubble: '#9ee8ff',
    sparkle: '#ffe45c',
    note: '#c494ff',
    crumb: '#f5b853'
  };
  for (let i = 0; i < count; i++) {
    if (sim.particles.length >= 64) sim.particles.shift();
    sim.particles.push({
      x: x + (Math.random() - 0.5) * 20,
      y: y - 10 + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 18,
      vy: -16 - Math.random() * 18,
      life: 0,
      maxLife: 1.0 + Math.random() * 0.6,
      kind,
      color: palette[kind]
    });
  }
}

export function gridToScreen(
  gridX: number,
  gridY: number,
  placement: 'floor' | 'wall' | 'rug'
): { x: number; y: number; cellW: number; cellH: number } {
  if (placement === 'wall') {
    return {
      x: Math.round(gridX * CELL_W),
      y: Math.round(10 + gridY * WALL_CELL_H),
      cellW: CELL_W,
      cellH: WALL_CELL_H
    };
  }
  return {
    x: Math.round(gridX * CELL_W),
    y: Math.round(FLOOR_TOP_Y + gridY * FLOOR_CELL_H),
    cellW: CELL_W,
    cellH: FLOOR_CELL_H
  };
}

export function screenToGrid(
  canvasX: number,
  canvasY: number,
  placement: 'floor' | 'wall' | 'rug'
): { gridX: number; gridY: number } {
  const gridX = Math.max(0, Math.min(ROOM_GRID_COLS - 1, Math.floor(canvasX / CELL_W)));
  if (placement === 'wall') {
    const gridY = Math.max(0, Math.min(ROOM_WALL_ROWS - 1, Math.floor((canvasY - 10) / WALL_CELL_H)));
    return { gridX, gridY };
  }
  const gridY = Math.max(0, Math.min(ROOM_FLOOR_ROWS - 1, Math.floor((canvasY - FLOOR_TOP_Y) / FLOOR_CELL_H)));
  return { gridX, gridY };
}

function drawScanlineEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color: string
) {
  ctx.fillStyle = color;
  const iry = Math.floor(ry);
  const rcX = Math.round(cx);
  const rcY = Math.round(cy);
  for (let dy = -iry; dy <= iry; dy++) {
    const ratio = (dy * dy) / (ry * ry);
    if (ratio > 1) continue;
    const halfW = Math.round(rx * Math.sqrt(1 - ratio));
    if (halfW > 0) {
      ctx.fillRect(rcX - halfW, rcY + dy, halfW * 2, 1);
    }
  }
}

function fillPixelEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  outline?: string
) {
  if (outline) {
    drawScanlineEllipse(ctx, cx, cy, rx + 1, ry + 1, outline);
  }
  drawScanlineEllipse(ctx, cx, cy, rx, ry, fill);
}

function drawFurniturePiece(
  ctx: CanvasRenderingContext2D,
  placed: PlacedFurniture,
  timeSec: number,
  isNight: boolean,
  highlight: 'selected' | 'hover' | null,
  activeFurnEffect?: RoomSimState['activeFurnEffect']
) {
  const def = FURNITURE_MAP[placed.itemId];
  if (!def) return;

  const pos = gridToScreen(placed.gridX, placed.gridY, def.placement);
  const w = Math.round(def.width * pos.cellW);
  const h = Math.round(def.height * pos.cellH);
  const x = pos.x;
  const y = pos.y;
  const [c1, c2, c3] = def.colors;
  const ol = '#2d1a3d';

  ctx.save();
  if (placed.flipped) {
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    ctx.translate(-x, -y);
  }

  // Soft floor shadow for floor items
  if (def.placement === 'floor') {
    ctx.fillStyle = 'rgba(35, 16, 52, 0.22)';
    ctx.fillRect(x + 2, y + h - 4, w - 4, 5);
  }

  switch (def.shape) {
    case 'window': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
      // Sky pane
      ctx.fillStyle = isNight ? '#192254' : '#7ad2ff';
      ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
      if (isNight) {
        // Moon + twinkling stars
        ctx.fillStyle = '#ffe878';
        ctx.fillRect(x + w / 2 - 4, y + 13, 9, 9);
        ctx.fillStyle = '#192254';
        ctx.fillRect(x + w / 2 - 1, y + 13, 6, 7);
        const blink = Math.sin(timeSec * 3) > 0;
        ctx.fillStyle = blink ? '#ffffff' : '#ffe878';
        ctx.fillRect(x + 15, y + 14, 2, 2);
        ctx.fillRect(x + w - 20, y + 18, 2, 2);
        ctx.fillRect(x + 21, y + h - 18, 2, 2);
        ctx.fillRect(x + w - 25, y + h - 16, 1, 1);
      } else {
        // Fluffy layered clouds + warm sun + gentle glint
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(x + w - 24, y + 12, 8, 8);
        ctx.fillStyle = '#fff5a8';
        ctx.fillRect(x + w - 23, y + 13, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 13, y + 16, 18, 5);
        ctx.fillRect(x + 16, y + 13, 10, 4);
        ctx.fillRect(x + 44, y + 28, 12, 4);
      }
      // Diagonal glass gleam
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(x + 12, y + 11, 2, 10);
      ctx.fillRect(x + 14, y + 14, 2, 10);
      // Lattice bars
      ctx.fillStyle = c1;
      ctx.fillRect(x + Math.floor(w / 2) - 2, y + 6, 4, h - 12);
      ctx.fillRect(x + 6, y + Math.floor(h / 2) - 2, w - 12, 4);
      // Draped curtains with pixel pleats
      ctx.fillStyle = '#533578';
      ctx.fillRect(x + 5, y + 6, 9, h - 10);
      ctx.fillRect(x + w - 14, y + 6, 9, h - 10);
      ctx.fillStyle = '#734f9e';
      ctx.fillRect(x + 7, y + 7, 3, h - 13);
      ctx.fillRect(x + w - 10, y + 7, 3, h - 13);
      // Window sill ledge
      ctx.fillStyle = ol;
      ctx.fillRect(x, y + h - 5, w, 5);
      ctx.fillStyle = '#8b61b5';
      ctx.fillRect(x + 2, y + h - 4, w - 4, 3);
      break;
    }

    case 'window_round': {
      fillPixelEllipse(ctx, x + w / 2, y + h / 2, w / 2 - 4, h / 2 - 4, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, y + h / 2, w / 2 - 8, h / 2 - 8, isNight ? '#162952' : c2, ol);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 14, y + 15, 10, 3);
      break;
    }

    case 'bed': {
      // Cozy wooden frame + headboard posts + plump pillow & paw quilt
      const topY = y - 10;
      const bedH = h + 10;
      // Headboard posts
      ctx.fillStyle = ol;
      ctx.fillRect(x + 1, topY - 3, 7, bedH + 3);
      ctx.fillRect(x + 1, topY, w - 2, bedH);
      ctx.fillStyle = c3; // wood frame
      ctx.fillRect(x + 3, topY - 1, 3, bedH - 1);
      ctx.fillRect(x + 3, topY + 2, w - 6, bedH - 4);
      // Wood highlight
      ctx.fillStyle = '#c48356';
      ctx.fillRect(x + 4, topY + 3, w - 8, 2);
      // Plump pillow with crease
      ctx.fillStyle = ol;
      ctx.fillRect(x + 7, topY + 7, 22, 14);
      ctx.fillStyle = '#fffaf2';
      ctx.fillRect(x + 8, topY + 8, 20, 12);
      ctx.fillStyle = '#e8dcf5';
      ctx.fillRect(x + 9, topY + 16, 18, 3);
      // Quilt blanket with folded top edge
      ctx.fillStyle = ol;
      ctx.fillRect(x + 25, topY + 6, w - 29, bedH - 11);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 26, topY + 7, w - 31, bedH - 13);
      ctx.fillStyle = c2; // folded edge
      ctx.fillRect(x + 26, topY + 7, 7, bedH - 13);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(x + 34, topY + 9, w - 41, 4);
      // Cute paw print on blanket
      ctx.fillStyle = '#ffe39c';
      ctx.fillRect(x + 48, topY + 19, 8, 6);
      ctx.fillRect(x + 46, topY + 15, 2, 2);
      ctx.fillRect(x + 50, topY + 13, 3, 2);
      ctx.fillRect(x + 55, topY + 15, 2, 2);
      break;
    }

    case 'cushion': {
      // Rounded plush cat-ear cushion
      const cx = x + w / 2;
      const cy = y + h / 2 + 2;
      // Cat ear bumps
      fillPixelEllipse(ctx, x + 13, y + 3, 6, 4, c2, ol);
      fillPixelEllipse(ctx, x + w - 13, y + 3, 6, 4, c2, ol);
      fillPixelEllipse(ctx, cx, cy, w / 2 - 4, h / 2 - 1, c2, ol);
      fillPixelEllipse(ctx, cx, cy + 1, w / 2 - 9, h / 2 - 4, c1);
      fillPixelEllipse(ctx, cx, cy + 2, w / 2 - 14, h / 2 - 6, c3);
      break;
    }

    case 'food_bowl':
    case 'water_bowl': {
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 + 2, 11, 6, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 - 1, 9, 4, c3, ol);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + w / 2 - 5, y + h / 2 - 2, 3, 1);
      ctx.fillStyle = c2;
      ctx.fillRect(x + w / 2 - 2, y + h / 2 + 4, 4, 2);
      break;
    }

    case 'cat_tree': {
      const topY = y - 24;
      const totalH = h + 24;
      // Base platform
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + h - 14, w - 8, 12);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 6, y + h - 12, w - 12, 8);
      // Scratching posts with sisal rope texture
      ctx.fillStyle = ol;
      ctx.fillRect(x + 14, topY + 18, 10, totalH - 28);
      ctx.fillRect(x + w - 24, topY + 34, 10, totalH - 44);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 16, topY + 20, 6, totalH - 32);
      ctx.fillRect(x + w - 22, topY + 36, 6, totalH - 48);
      ctx.fillStyle = '#805334';
      for (let ry = topY + 22; ry < y + h - 16; ry += 4) {
        ctx.fillRect(x + 16, ry, 6, 1);
        if (ry >= topY + 38) ctx.fillRect(x + w - 22, ry, 6, 1);
      }
      // Middle & top plush perches
      ctx.fillStyle = ol;
      ctx.fillRect(x + 7, topY + 32, w - 14, 10);
      ctx.fillRect(x + 5, topY + 10, w - 10, 11);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 9, topY + 34, w - 18, 6);
      ctx.fillRect(x + 7, topY + 12, w - 14, 7);
      ctx.fillStyle = '#fff5eb';
      ctx.fillRect(x + 10, topY + 12, w - 20, 2);
      // Dangling pom-pom toy
      const swing = Math.round(Math.sin(timeSec * 2.2) * 1);
      ctx.fillStyle = ol;
      ctx.fillRect(x + 11, topY + 21, 1, 7);
      ctx.fillRect(x + 9 + swing, topY + 27, 5, 5);
      ctx.fillStyle = '#ff789e';
      ctx.fillRect(x + 10 + swing, topY + 28, 3, 3);
      break;
    }

    case 'tv_console': {
      const topY = y - 16;
      // Wooden console
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + 8, w - 8, h - 8);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, y + 10, w - 12, h - 12);
      ctx.fillStyle = '#c47b4d';
      ctx.fillRect(x + 7, y + 11, w - 14, 2);
      ctx.fillStyle = '#733e22';
      ctx.fillRect(x + 10, y + 15, 24, h - 19);
      ctx.fillRect(x + w - 34, y + 15, 24, h - 19);
      // Brass drawer knobs
      ctx.fillStyle = '#ffd86b';
      ctx.fillRect(x + 21, y + 18, 2, 2);
      ctx.fillRect(x + w - 23, y + 18, 2, 2);
      // TV Screen above console
      ctx.fillStyle = ol;
      ctx.fillRect(x + 14, topY, w - 28, 28);
      ctx.fillRect(x + w / 2 - 6, topY + 26, 12, 4);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 17, topY + 3, w - 34, 22);
      // Screen glow & animated cute cat face on TV!
      ctx.fillStyle = '#a8e3ff';
      ctx.fillRect(x + 18, topY + 4, 12, 3);
      const tvBob = Math.sin(timeSec * 2.5) > 0 ? 0 : 1;
      ctx.fillStyle = c3;
      ctx.fillRect(x + 34, topY + 8 + tvBob, 20, 12);
      ctx.fillRect(x + 34, topY + 5 + tvBob, 4, 4);
      ctx.fillRect(x + 50, topY + 5 + tvBob, 4, 4);
      ctx.fillStyle = ol;
      ctx.fillRect(x + 39, topY + 12 + tvBob, 2, 2);
      ctx.fillRect(x + 47, topY + 12 + tvBob, 2, 2);
      ctx.fillStyle = '#ff94b8';
      ctx.fillRect(x + 36, topY + 15 + tvBob, 2, 1);
      ctx.fillRect(x + 50, topY + 15 + tvBob, 2, 1);
      break;
    }

    case 'chest': {
      const topY = y - 6;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, topY, w - 8, h + 6);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, topY + 2, w - 12, h + 2);
      ctx.fillStyle = '#b86f42';
      ctx.fillRect(x + 7, topY + 3, w - 14, 3);
      ctx.fillStyle = c2; // gold bands & lock
      ctx.fillRect(x + 10, topY + 2, 4, h + 2);
      ctx.fillRect(x + w - 14, topY + 2, 4, h + 2);
      ctx.fillRect(x + 6, topY + 10, w - 12, 3);
      ctx.fillRect(x + w / 2 - 3, topY + 9, 6, 6);
      break;
    }

    case 'bookshelf': {
      const topY = y - 28;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, topY, w - 4, h + 28);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, topY + 2, w - 8, h + 24);
      for (let row = 0; row < 3; row++) {
        const sy = topY + 6 + row * 16;
        ctx.fillStyle = '#4f2a18';
        ctx.fillRect(x + 6, sy, w - 12, 12);
        const bookCols = [c2, c3, '#ffd84d', '#6fe088', '#ff9ec4'];
        for (let b = 0; b < Math.floor((w - 14) / 5); b++) {
          ctx.fillStyle = bookCols[(b + row) % bookCols.length];
          ctx.fillRect(x + 7 + b * 5, sy + 2, 4, 10);
        }
      }
      break;
    }

    case 'sofa': {
      const topY = y - 10;
      const totalH = h + 10;
      // Wooden sofa legs
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, y + h - 4, 5, 4);
      ctx.fillRect(x + w - 11, y + h - 4, 5, 4);
      // Curved padded backrest
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, topY, w - 12, totalH - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 8, topY + 2, w - 16, totalH - 8);
      // Plush armrests on left & right
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, topY + 12, 10, totalH - 14);
      ctx.fillRect(x + w - 12, topY + 12, 10, totalH - 14);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, topY + 14, 6, totalH - 18);
      ctx.fillRect(x + w - 10, topY + 14, 6, totalH - 18);
      // Highlighted seat cushions
      ctx.fillStyle = c2;
      ctx.fillRect(x + 12, topY + 16, w - 24, totalH - 22);
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 1, topY + 18, 2, totalH - 26);
      // Cute paw emblem / throw pillow
      fillPixelEllipse(ctx, x + 22, topY + 11, 5, 4, c3, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 20, topY + 10, 4, 3);
      break;
    }

    case 'rug_oval': {
      const cx = x + w / 2;
      const cy = y + h / 2;
      fillPixelEllipse(ctx, cx, cy, w / 2 - 3, h / 2 - 2, c1, ol);
      fillPixelEllipse(ctx, cx, cy, w / 2 - 11, h / 2 - 6, c2);
      fillPixelEllipse(ctx, cx, cy, w / 2 - 22, h / 2 - 10, c3);
      // Soft woven highlight dots
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(cx - 12, cy - 3, 5, 2);
      ctx.fillRect(cx + 8, cy + 2, 6, 2);
      break;
    }

    case 'rug_heart': {
      const cx = x + w / 2;
      const cy = y + h / 2;
      fillPixelEllipse(ctx, cx - 10, cy - 3, 18, 11, c1, ol);
      fillPixelEllipse(ctx, cx + 10, cy - 3, 18, 11, c1, ol);
      fillPixelEllipse(ctx, cx, cy + 3, 22, 11, c1);
      fillPixelEllipse(ctx, cx, cy + 1, 14, 7, c2);
      break;
    }

    case 'rug_rect': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + 3, w - 8, h - 6);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, y + 5, w - 12, h - 10);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 14, y + 9, w - 28, h - 18);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 24, y + 13, w - 48, h - 26);
      break;
    }

    case 'lamp_table':
    case 'lamp_floor': {
      const tall = def.shape === 'lamp_floor';
      const topY = tall ? y - 24 : y - 10;
      const totalH = h + (tall ? 24 : 10);
      // Warm light halo
      const grad = ctx.createRadialGradient(x + w / 2, topY + 8, 4, x + w / 2, topY + 8, tall ? 52 : 44);
      grad.addColorStop(0, isNight ? 'rgba(255, 228, 128, 0.48)' : 'rgba(255, 228, 136, 0.34)');
      grad.addColorStop(1, 'rgba(255, 226, 130, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 36, topY - 28, w + 72, 92);

      // Stand & base
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 2, topY + 12, 4, totalH - 16);
      ctx.fillRect(x + w / 2 - 6, y + h - 6, 12, 4);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 1, topY + 13, 2, totalH - 18);
      ctx.fillRect(x + w / 2 - 5, y + h - 5, 10, 2);
      // Trapezoid pleated lampshade
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, topY, w - 12, 4);
      ctx.fillRect(x + 4, topY + 4, w - 8, 10);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 7, topY + 2, w - 14, 3);
      ctx.fillRect(x + 5, topY + 5, w - 10, 7);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 6, w - 16, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + w / 2 - 3, topY + 7, 6, 2);
      break;
    }

    case 'hanging_plant': {
      const sway = Math.round(Math.sin(timeSec * 1.8 + placed.gridX) * 1);
      // Hanging cords
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 1, y, 2, 7);
      ctx.fillRect(x + w / 2 - 5, y + 6, 1, 6);
      ctx.fillRect(x + w / 2 + 4, y + 6, 1, 6);
      // Terracotta pot
      ctx.fillStyle = ol;
      ctx.fillRect(x + 7, y + 12, w - 14, 10);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 8, y + 13, w - 16, 8);
      ctx.fillStyle = '#e6a56e';
      ctx.fillRect(x + 8, y + 13, w - 16, 2);
      // Lush leafy crown & trailing vines
      fillPixelEllipse(ctx, x + w / 2 + sway, y + 10, 9, 5, c2, ol);
      fillPixelEllipse(ctx, x + w / 2 - 2 + sway, y + 9, 6, 4, c1);
      // Trailing leaf clusters
      const drawVine = (vx: number, vy: number, len: number) => {
        for (let i = 0; i < len; i += 4) {
          ctx.fillStyle = ol;
          ctx.fillRect(vx - 1, vy + i, 5, 4);
          ctx.fillStyle = i % 8 === 0 ? c1 : c2;
          ctx.fillRect(vx, vy + i + 1, 3, 2);
        }
      };
      drawVine(x + 5 + sway, y + 15, 13);
      drawVine(x + w / 2 - 2 + sway, y + 18, 12);
      drawVine(x + w - 9 + sway, y + 15, 15);
      break;
    }

    case 'tall_plant':
    case 'small_plant': {
      const topY = def.shape === 'tall_plant' ? y - 16 : y - 4;
      // Shaded ceramic/clay pot
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, y + h - 14, w - 12, 12);
      ctx.fillRect(x + 5, y + h - 15, w - 10, 4);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 8, y + h - 12, w - 16, 8);
      ctx.fillStyle = '#f2a57c';
      ctx.fillRect(x + 6, y + h - 14, w - 12, 2);
      // Layered botanical leaves
      const midX = x + w / 2;
      fillPixelEllipse(ctx, midX - 5, topY + 11, 6, 6, c2, ol);
      fillPixelEllipse(ctx, midX + 5, topY + 13, 6, 5, c2, ol);
      fillPixelEllipse(ctx, midX, topY + 6, 7, 6, c1, ol);
      ctx.fillStyle = '#8ef082';
      ctx.fillRect(midX - 2, topY + 3, 4, 2);
      break;
    }

    case 'wall_art': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 3, y + 2, w - 6, h - 4);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 5, y + 4, w - 10, h - 8);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 8, y + 7, w - 16, Math.floor((h - 14) / 2));
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, y + 7 + Math.floor((h - 14) / 2), w - 16, Math.ceil((h - 14) / 2));
      // Sun accent
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(x + w - 16, y + 9, 4, 4);
      break;
    }

    case 'wall_shelf': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, y + h - 8, w - 4, 6);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, y + h - 6, w - 8, 3);
      // Star trophy & little succulent pot on shelf
      ctx.fillStyle = ol;
      ctx.fillRect(x + 12, y + 5, 8, 10);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 13, y + 6, 6, 8);
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(x + 15, y + 8, 2, 3);
      ctx.fillStyle = ol;
      ctx.fillRect(x + w - 20, y + 8, 9, 8);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w - 19, y + 9, 7, 4);
      ctx.fillStyle = '#d97e54';
      ctx.fillRect(x + w - 18, y + 13, 5, 3);
      break;
    }

    case 'toy_fish': {
      // Plush pixel fish with tail fin, stripe, and eye!
      const fx = x + 13;
      const fy = y + 10;
      // Tail fin
      ctx.fillStyle = ol;
      ctx.fillRect(fx - 9, fy - 4, 4, 8);
      ctx.fillStyle = c2;
      ctx.fillRect(fx - 8, fy - 3, 3, 6);
      // Fish body
      fillPixelEllipse(ctx, fx, fy, 6, 4, c1, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(fx - 2, fy - 2, 3, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(fx + 2, fy - 1, 2, 2);
      ctx.fillStyle = ol;
      ctx.fillRect(fx + 3, fy - 1, 1, 1);
      break;
    }

    case 'toy_yarn': {
      fillPixelEllipse(ctx, x + 15, y + 11, 7, 6, c1, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 11, y + 8, 6, 2);
      ctx.fillRect(x + 13, y + 12, 5, 2);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 19, y + 15, 6, 2);
      break;
    }

    case 'dog_house': {
      const topY = y - 14;
      // Red pitched roof
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, topY + 2, w - 12, 6);
      ctx.fillRect(x + 2, topY + 7, w - 4, 9);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 4, w - 16, 4);
      ctx.fillRect(x + 4, topY + 8, w - 8, 7);
      // Warm wood cabin body
      ctx.fillStyle = ol;
      ctx.fillRect(x + 5, topY + 15, w - 10, h + 14 - 15);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 7, topY + 16, w - 14, h + 12 - 16);
      // Dark arched doorway + cozy bone badge
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 9, y + h - 18, 18, 16);
      ctx.fillStyle = '#ffdf99';
      ctx.fillRect(x + w / 2 - 5, topY + 10, 10, 4);
      break;
    }

    case 'toy_bone': {
      // Tennis ball + dog bone
      fillPixelEllipse(ctx, x + 9, y + 12, 5, 5, c2, ol);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 7, y + 10, 2, 4);
      ctx.fillStyle = ol;
      ctx.fillRect(x + 15, y + 12, 11, 5);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 16, y + 13, 9, 3);
      ctx.fillRect(x + 15, y + 11, 2, 7);
      ctx.fillRect(x + 24, y + 11, 2, 7);
      break;
    }

    case 'wall_ribbons': {
      // Trophy shelf & 2 prize ribbons
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + 14, w - 8, 5);
      ctx.fillStyle = '#a86238';
      ctx.fillRect(x + 5, y + 15, w - 10, 3);
      // Gold trophy
      ctx.fillStyle = c1;
      ctx.fillRect(x + 10, y + 4, 8, 7);
      ctx.fillRect(x + 12, y + 11, 4, 3);
      // Blue & pink ribbons
      fillPixelEllipse(ctx, x + 32, y + 10, 5, 5, c2, ol);
      ctx.fillRect(x + 30, y + 15, 2, 6);
      ctx.fillRect(x + 33, y + 15, 2, 6);
      fillPixelEllipse(ctx, x + 46, y + 10, 5, 5, c3, ol);
      ctx.fillRect(x + 44, y + 15, 2, 6);
      ctx.fillRect(x + 47, y + 15, 2, 6);
      break;
    }

    case 'kitty_bed': {
      const topY = y - 10;
      const bedH = h + 10;
      // Cute round pet ears on headboard
      fillPixelEllipse(ctx, x + 16, topY + 2, 9, 8, c1, ol);
      fillPixelEllipse(ctx, x + w - 16, topY + 2, 9, 8, c1, ol);
      fillPixelEllipse(ctx, x + 16, topY + 3, 5, 4, c2);
      fillPixelEllipse(ctx, x + w - 16, topY + 3, 5, 4, c2);
      // Round plush bed body
      fillPixelEllipse(ctx, x + w / 2, topY + bedH / 2 + 4, w / 2 - 4, bedH / 2 - 2, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, topY + bedH / 2 + 6, w / 2 - 11, bedH / 2 - 7, c2);
      fillPixelEllipse(ctx, x + w / 2, topY + bedH / 2 + 7, w / 2 - 18, bedH / 2 - 11, c3);
      // Cute face eyes & whiskers on headboard
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 8, topY + 10, 3, 2);
      ctx.fillRect(x + w / 2 + 5, topY + 10, 3, 2);
      ctx.fillStyle = '#ff6b9e';
      ctx.fillRect(x + w / 2 - 1, topY + 12, 2, 2);
      break;
    }

    case 'carrot_house': {
      const topY = y - 16;
      // Leafy green carrot top
      fillPixelEllipse(ctx, x + w / 2 - 5, topY + 4, 6, 5, c2, ol);
      fillPixelEllipse(ctx, x + w / 2 + 5, topY + 4, 6, 5, c2, ol);
      fillPixelEllipse(ctx, x + w / 2, topY + 2, 5, 5, '#86e86b', ol);
      // Plump orange carrot dome
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 - 1, w / 2 - 4, (h + 10) / 2, c1, ol);
      ctx.fillStyle = '#ffb566';
      ctx.fillRect(x + 12, y + 2, 6, 3);
      ctx.fillRect(x + 14, y + 10, 5, 2);
      // Dark doorway arch
      fillPixelEllipse(ctx, x + w / 2, y + h - 8, 9, 9, c3, ol);
      ctx.fillRect(x + w / 2 - 9, y + h - 9, 18, 9);
      break;
    }

    case 'vine_window': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + 2, w - 8, h - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, y + 4, w - 12, h - 8);
      ctx.fillStyle = isNight ? '#1b2b59' : c3;
      ctx.fillRect(x + 10, y + 8, w - 20, h - 16);
      // Meadow view
      ctx.fillStyle = isNight ? '#2c4a38' : '#7ae06c';
      ctx.fillRect(x + 10, y + h - 16, w - 20, 8);
      // Frame bars + blooming green vine leaves
      ctx.fillStyle = c1;
      ctx.fillRect(x + w / 2 - 2, y + 6, 4, h - 12);
      ctx.fillStyle = c2;
      for (let vx = x + 6; vx < x + w - 10; vx += 10) {
        ctx.fillRect(vx, y + 3, 6, 5);
        ctx.fillStyle = '#ffe45e';
        ctx.fillRect(vx + 2, y + 5, 2, 2);
        ctx.fillStyle = c2;
      }
      ctx.fillRect(x + 5, y + 8, 5, 16);
      ctx.fillRect(x + w - 10, y + 8, 5, 16);
      break;
    }

    case 'toy_carrot': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 8, y + 10, 14, 7);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 9, y + 11, 12, 5);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 21, y + 9, 5, 7);
      break;
    }

    case 'honey_pot': {
      // Wooden pedestal table + dripping HONEY jar
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, y + 8, w - 12, h - 8);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, y + 10, w - 16, h - 12);
      // Honey jar
      fillPixelEllipse(ctx, x + w / 2, y + 3, 12, 8, c1, ol);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 9, y - 3, 18, 4);
      ctx.fillRect(x + w / 2 - 5, y + 1, 3, 6);
      ctx.fillRect(x + w / 2 + 2, y + 1, 2, 5);
      break;
    }

    case 'teepee': {
      const topY = y - 22;
      const totalH = h + 22;
      // Wooden apex poles
      ctx.fillStyle = c2;
      ctx.fillRect(x + w / 2 - 4, topY, 3, 12);
      ctx.fillRect(x + w / 2 + 1, topY, 3, 12);
      // Striped cream canvas cone
      for (let row = 0; row < totalH - 10; row += 2) {
        const halfW = Math.round(4 + (row / (totalH - 10)) * (w / 2 - 5));
        ctx.fillStyle = ol;
        ctx.fillRect(x + w / 2 - halfW - 1, topY + 8 + row, halfW * 2 + 2, 2);
        ctx.fillStyle = row % 8 < 4 ? c1 : '#f2dfc2';
        ctx.fillRect(x + w / 2 - halfW, topY + 8 + row, halfW * 2, 2);
      }
      // Cozy dark interior entrance + banner
      ctx.fillStyle = '#472a18';
      ctx.fillRect(x + w / 2 - 7, y + h - 22, 14, 20);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 10, topY + 24, 20, 3);
      break;
    }

    case 'toy_duck': {
      fillPixelEllipse(ctx, x + 15, y + 13, 7, 5, c1, ol);
      fillPixelEllipse(ctx, x + 18, y + 7, 5, 4, c1, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 22, y + 7, 4, 3);
      ctx.fillStyle = ol;
      ctx.fillRect(x + 19, y + 6, 2, 2);
      break;
    }

    case 'pool': {
      // Inflatable splash pool with rippling water & duck floatie
      const cx = x + w / 2;
      const cy = y + h / 2 + 1;
      const splashAmp = activeFurnEffect?.uid === placed.uid && activeFurnEffect.kind === 'splash' ? 2 : 0;
      fillPixelEllipse(ctx, cx, cy, w / 2 - 2, h / 2 - 2, c1, ol);
      fillPixelEllipse(ctx, cx, cy - 2, w / 2 - 4, h / 2 - 4, c2, ol);
      fillPixelEllipse(ctx, cx, cy - 1, w / 2 - 9, h / 2 - 7, '#57c8ff');
      // Ripple gleam & floating ring
      const rip = Math.round(Math.sin(timeSec * 3.5) * 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 12 + rip, cy - 3 - splashAmp, 8, 2);
      fillPixelEllipse(ctx, cx + 8, cy - 1 - splashAmp, 6, 4, '#ff7da8', ol);
      fillPixelEllipse(ctx, cx + 8, cy - 1 - splashAmp, 2, 1, '#57c8ff');
      break;
    }

    case 'tub': {
      // Clawfoot bubble bathtub
      const topY = y - 6;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, topY + 6, w - 8, h - 2);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, topY + 8, w - 12, h - 6);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 6, w - 16, 6);
      // White fluffy soap bubbles + brass faucet
      const bub = Math.round(Math.sin(timeSec * 3) * 1);
      fillPixelEllipse(ctx, x + 16, topY + 6 + bub, 6, 4, '#ffffff', ol);
      fillPixelEllipse(ctx, x + 28, topY + 5 - bub, 7, 5, '#ffffff', ol);
      fillPixelEllipse(ctx, x + 40, topY + 6 + bub, 5, 4, '#ffffff', ol);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w - 12, topY, 4, 8);
      ctx.fillRect(x + w - 16, topY, 6, 3);
      break;
    }

    case 'clam_bed': {
      const topY = y - 10;
      // Scalloped purple seashell back
      fillPixelEllipse(ctx, x + w / 2, topY + 12, w / 2 - 6, 16, c1, ol);
      ctx.fillStyle = '#9c5fc9';
      ctx.fillRect(x + 20, topY + 4, 2, 14);
      ctx.fillRect(x + w / 2 - 1, topY + 2, 2, 16);
      ctx.fillRect(x + w - 22, topY + 4, 2, 14);
      // Base shell & plush pearl cushion
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 + 2, w / 2 - 4, h / 2 - 3, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 + 2, w / 2 - 12, h / 2 - 6, c2);
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 + 1, 14, 7, c3);
      break;
    }

    case 'jellyfish_lamp': {
      const pulse = activeFurnEffect?.uid === placed.uid ? 0.55 : 0.34 + Math.sin(timeSec * 2.5) * 0.08;
      const grad = ctx.createRadialGradient(x + w / 2, y + 14, 3, x + w / 2, y + 14, 46);
      grad.addColorStop(0, `rgba(175, 130, 255, ${pulse})`);
      grad.addColorStop(1, 'rgba(130, 235, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 30, y - 18, w + 60, 80);

      // Glowing dome & drifting tentacles
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 1, y, 2, 7);
      fillPixelEllipse(ctx, x + w / 2, y + 14, 10, 7, c1, ol);
      fillPixelEllipse(ctx, x + w / 2 - 2, y + 12, 5, 3, c3);
      const sway = Math.round(Math.sin(timeSec * 3) * 1.5);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8 + sway, y + 21, 2, 16);
      ctx.fillRect(x + w / 2 - 1 - sway, y + 21, 2, 19);
      ctx.fillRect(x + w - 10 + sway, y + 21, 2, 15);
      break;
    }

    case 'bubble_tank': {
      const topY = y - 10;
      // Stand base
      ctx.fillStyle = ol;
      ctx.fillRect(x + 12, y + h - 10, w - 24, 9);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 14, y + h - 8, w - 28, 5);
      // Glowing spherical aquarium orb
      fillPixelEllipse(ctx, x + w / 2, topY + 20, 20, 18, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, topY + 20, 16, 14, '#2475a8');
      // Tiny swimming coral fish + rising bubbles
      const fx = Math.round(Math.sin(timeSec * 2) * 5);
      ctx.fillStyle = c2;
      ctx.fillRect(x + w / 2 - 4 + fx, topY + 20, 7, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + w / 2 - 8, topY + 12 - (Math.floor(timeSec * 4) % 4), 2, 2);
      ctx.fillRect(x + w / 2 + 6, topY + 15 - (Math.floor(timeSec * 3) % 4), 2, 2);
      break;
    }

    case 'coral': {
      const topY = y - 10;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 8, topY + 12, 5, h + 6);
      ctx.fillRect(x + 16, topY + 6, 5, h + 12);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 9, topY + 13, 3, h + 4);
      ctx.fillRect(x + 17, topY + 7, 3, h + 10);
      // Pink coral branch + yellow starfish
      fillPixelEllipse(ctx, x + 8, y + h - 10, 5, 4, c2, ol);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 17, y + h - 7, 6, 5);
      break;
    }

    case 'bamboo_bed': {
      const topY = y - 8;
      // Bamboo frame & headboard
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, topY, w - 4, h + 8);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, topY + 2, w - 8, h + 4);
      // Bamboo joint rings
      ctx.fillStyle = '#3f7830';
      ctx.fillRect(x + 24, topY + 2, 2, 6);
      ctx.fillRect(x + w - 26, topY + 2, 2, 6);
      // White linen & bamboo-leaf pillow
      ctx.fillStyle = c2;
      ctx.fillRect(x + 10, topY + 8, w - 20, h - 4);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 12, topY + 10, 16, 10);
      ctx.fillRect(x + 34, topY + 12, w - 46, h - 10);
      break;
    }

    case 'panda_scroll': {
      // Wooden dowel + cream calligraphy scroll with pixel "熊"
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, y + 2, w - 8, h - 4);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 5, y + 3, w - 10, 5);
      ctx.fillRect(x + 5, y + h - 8, w - 10, 5);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 7, y + 8, w - 14, h - 16);
      // Pixel calligraphy stroke motif
      ctx.fillStyle = c3;
      ctx.fillRect(x + 10, y + 12, 10, 2);
      ctx.fillRect(x + 14, y + 12, 2, 12);
      ctx.fillRect(x + 10, y + 17, 9, 2);
      ctx.fillRect(x + 10, y + 24, 10, 2);
      ctx.fillRect(x + 10, y + 29, 2, 3);
      ctx.fillRect(x + 14, y + 29, 2, 3);
      ctx.fillRect(x + 18, y + 29, 2, 3);
      break;
    }

    case 'bamboo_clump': {
      const topY = y - 24;
      const sway = Math.round(Math.sin(timeSec * 1.6 + placed.gridX) * 1);
      // 2 tall bamboo stalks with joints
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, topY, 6, h + 22);
      ctx.fillRect(x + 16, topY + 6, 6, h + 16);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 7, topY + 1, 4, h + 20);
      ctx.fillRect(x + 17, topY + 7, 4, h + 14);
      ctx.fillStyle = c2;
      for (let by = topY + 8; by < y + h - 4; by += 12) {
        ctx.fillRect(x + 6, by, 6, 2);
        ctx.fillRect(x + 16, by + 4, 6, 2);
      }
      // Leaf sprays
      fillPixelEllipse(ctx, x + 6 + sway, topY + 8, 6, 3, c3, ol);
      fillPixelEllipse(ctx, x + 22 + sway, topY + 14, 6, 3, c3, ol);
      break;
    }

    case 'hamster_wheel': {
      const topY = y - 10;
      const spinning = activeFurnEffect?.uid === placed.uid && activeFurnEffect.kind === 'spin';
      const angle = timeSec * (spinning ? 12 : 1.4);
      const cx = x + w / 2;
      const cy = topY + 20;
      // Stand
      ctx.fillStyle = ol;
      ctx.fillRect(cx - 12, y + h - 8, 24, 6);
      ctx.fillRect(cx - 3, cy, 6, y + h - cy - 6);
      ctx.fillStyle = c3;
      ctx.fillRect(cx - 10, y + h - 7, 20, 4);
      // Outer wooden rim
      fillPixelEllipse(ctx, cx, cy, 18, 17, c1, ol);
      fillPixelEllipse(ctx, cx, cy, 13, 12, c2);
      // Rotating spokes
      ctx.fillStyle = c3;
      for (let i = 0; i < 4; i++) {
        const a = angle + (i * Math.PI) / 2;
        const sx = Math.round(cx + Math.cos(a) * 9);
        const sy = Math.round(cy + Math.sin(a) * 8);
        ctx.fillRect(sx - 1, sy - 1, 3, 3);
      }
      fillPixelEllipse(ctx, cx, cy, 4, 4, c1, ol);
      break;
    }

    case 'burrow_house': {
      const topY = y - 10;
      fillPixelEllipse(ctx, x + w / 2, y + h / 2, w / 2 - 4, (h + 10) / 2, c1, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 8, w - 16, 4);
      // Round doorway
      fillPixelEllipse(ctx, x + w / 2, y + h - 9, 10, 9, c3, ol);
      ctx.fillRect(x + w / 2 - 10, y + h - 9, 20, 9);
      break;
    }

    case 'hamster_tubes': {
      // Translucent overhead blue climbing tubes
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, y + 6, w - 4, 14);
      ctx.fillRect(x + 6, y + 16, 14, 12);
      ctx.fillRect(x + w - 20, y + 16, 14, 12);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, y + 8, w - 8, 10);
      ctx.fillRect(x + 8, y + 16, 10, 10);
      ctx.fillRect(x + w - 18, y + 16, 10, 10);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 6, y + 10, w - 12, 3);
      // Orange connector rings
      ctx.fillStyle = c3;
      ctx.fillRect(x + 24, y + 7, 3, 12);
      ctx.fillRect(x + w - 27, y + 7, 3, 12);
      break;
    }

    case 'igloo_bed': {
      const topY = y - 12;
      // Snow brick dome
      fillPixelEllipse(ctx, x + w / 2, y + h / 2 + 1, w / 2 - 4, (h + 14) / 2, c1, ol);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 12, topY + 12, w - 24, 2);
      ctx.fillRect(x + 8, topY + 20, w - 16, 2);
      // Entrance tunnel
      fillPixelEllipse(ctx, x + w / 2 - 8, y + h - 9, 12, 10, c1, ol);
      fillPixelEllipse(ctx, x + w / 2 - 8, y + h - 8, 8, 8, c3, ol);
      ctx.fillRect(x + w / 2 - 16, y + h - 8, 16, 8);
      break;
    }

    case 'ice_slide': {
      const topY = y - 12;
      // Ladder steps on left
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, topY + 6, 16, h + 6);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 8, topY + 8, 12, h + 2);
      // Sloped icy chute going right
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = ol;
        ctx.fillRect(x + 18 + i * 10, topY + 8 + i * 5, 14, 12);
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.fillRect(x + 20 + i * 10, topY + 10 + i * 5, 10, 8);
      }
      break;
    }

    case 'snow_pals': {
      // Fluffy snowball + mini penguin plush
      fillPixelEllipse(ctx, x + 14, y + 12, 7, 6, c1, ol);
      fillPixelEllipse(ctx, x + 38, y + 11, 6, 7, c2, ol);
      fillPixelEllipse(ctx, x + 38, y + 12, 4, 5, c1);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 37, y + 8, 2, 2);
      break;
    }

    case 'ice_window': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
      ctx.fillStyle = isNight ? c2 : '#99e2ff';
      ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
      // Distant snowy mountain peaks & aurora ribbon
      ctx.fillStyle = '#e8f7ff';
      ctx.fillRect(x + 12, y + h - 18, 18, 10);
      ctx.fillRect(x + 36, y + h - 22, 22, 14);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 2, y + 6, 4, h - 12);
      ctx.fillRect(x + 6, y + h / 2 - 2, w - 12, 4);
      break;
    }

    case 'snowman': {
      const topY = y - 16;
      // Lower & upper snow spheres
      fillPixelEllipse(ctx, x + w / 2, y + h - 10, 11, 9, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, topY + 16, 8, 7, c1, ol);
      // Cozy red scarf
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 7, topY + 21, 14, 4);
      ctx.fillStyle = c2;
      ctx.fillRect(x + w / 2 - 6, topY + 22, 12, 3);
      ctx.fillRect(x + w / 2 + 2, topY + 24, 3, 6);
      // Eyes & carrot nose
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 3, topY + 14, 2, 2);
      ctx.fillRect(x + w / 2 + 2, topY + 14, 2, 2);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2, topY + 16, 5, 2);
      // Little top hat
      ctx.fillStyle = ol;
      ctx.fillRect(x + w / 2 - 7, topY + 8, 14, 3);
      ctx.fillRect(x + w / 2 - 5, topY + 2, 10, 6);
      break;
    }

    case 'snow_globe': {
      const grad = ctx.createRadialGradient(x + w / 2, y + 4, 2, x + w / 2, y + 4, 34);
      grad.addColorStop(0, 'rgba(170, 235, 255, 0.42)');
      grad.addColorStop(1, 'rgba(170, 235, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 16, y - 18, w + 32, 54);
      // Base
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, y + h - 9, w - 12, 7);
      ctx.fillStyle = c3;
      ctx.fillRect(x + 8, y + h - 7, w - 16, 4);
      // Crystal sphere
      fillPixelEllipse(ctx, x + w / 2, y + 5, 10, 10, c1, ol);
      fillPixelEllipse(ctx, x + w / 2, y + 5, 8, 8, c2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + w / 2 - 4, y + 2, 2, 2);
      ctx.fillRect(x + w / 2 + 3, y + 6, 2, 2);
      break;
    }

    case 'mobile': {
      const sway = Math.round(Math.sin(timeSec * 2) * 1.5);
      ctx.fillStyle = ol;
      ctx.fillRect(x + 6, y + 4, w - 12, 3);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 7, y + 5, w - 14, 1);
      // Hanging stars & crescent
      ctx.fillStyle = ol;
      ctx.fillRect(x + 12, y + 7, 1, 10);
      ctx.fillRect(x + w / 2, y + 7, 1, 14);
      ctx.fillRect(x + w - 13, y + 7, 1, 11);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 10 + sway, y + 17, 5, 5);
      ctx.fillRect(x + w / 2 - 3 - sway, y + 21, 6, 6);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w - 15 + sway, y + 18, 5, 5);
      break;
    }

    case 'mirror': {
      ctx.fillStyle = ol;
      ctx.fillRect(x + 5, y + 2, w - 10, h - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 7, y + 4, w - 14, h - 8);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 9, y + 6, w - 18, h - 12);
      // Diagonal glass shine
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 11, y + 9, 3, 9);
      ctx.fillRect(x + 14, y + 13, 2, 6);
      break;
    }

    case 'nightstand': {
      const topY = y - 4;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 4, topY + 2, w - 8, h + 2);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 6, topY + 4, w - 12, h - 2);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 7, w - 16, 7);
      ctx.fillRect(x + 8, topY + 16, w - 16, 7);
      ctx.fillStyle = c3;
      ctx.fillRect(x + w / 2 - 2, topY + 9, 4, 2);
      ctx.fillRect(x + w / 2 - 2, topY + 18, 4, 2);
      break;
    }

    default: {
      const topY = def.height > 1 ? y - 8 : y;
      ctx.fillStyle = ol;
      ctx.fillRect(x + 3, topY + 2, w - 6, h + (y - topY) - 4);
      ctx.fillStyle = c1;
      ctx.fillRect(x + 5, topY + 4, w - 10, h + (y - topY) - 8);
      ctx.fillStyle = c2;
      ctx.fillRect(x + 8, topY + 7, w - 16, Math.max(4, h - 12));
      ctx.fillStyle = c3;
      ctx.fillRect(x + 10, topY + 9, Math.max(4, w - 20), 4);
      break;
    }
  }

  // Editor highlight frame
  if (highlight) {
    ctx.strokeStyle = highlight === 'selected' ? '#ffd84d' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }

  ctx.restore();
}

export interface RoomRenderOptions {
  themeId: string;
  wallpaperThemeId?: string;
  floorThemeId?: string;
  lightingPreset?: RoomLightingPreset;
  layout: PlacedFurniture[];
  activePet: OwnedPet;
  secondaryPets: OwnedPet[];
  sim: RoomSimState;
  timeSec: number;
  isNight: boolean;
  editMode: boolean;
  selectedUid: string | null;
  hoverGrid: { gridX: number; gridY: number; canPlace: boolean; width: number; height: number; placement: 'floor' | 'wall' | 'rug' } | null;
  activeEventId: string | null;
}

export function renderRoomCanvas(
  ctx: CanvasRenderingContext2D,
  opts: RoomRenderOptions
) {
  ctx.imageSmoothingEnabled = false;
  const baseTheme: RoomTheme = THEME_MAP[opts.themeId] || THEME_MAP.theme_lavender_cozy;
  const wallTheme: RoomTheme = THEME_MAP[opts.wallpaperThemeId || opts.themeId] || baseTheme;
  const floorTheme: RoomTheme = THEME_MAP[opts.floorThemeId || opts.themeId] || baseTheme;
  const wallStyle = wallTheme.backdropStyle || 'classic';
  const floorStyle = floorTheme.backdropStyle || 'classic';

  // 1. Wall background + biome details
  ctx.fillStyle = wallTheme.wallTop;
  ctx.fillRect(0, 0, CANVAS_W, 88);

  if (wallStyle === 'underwater_axolotl') {
    // Sunbeams slanting through deep ocean water
    ctx.fillStyle = 'rgba(130, 240, 255, 0.12)';
    for (let rx = 24; rx < CANVAS_W; rx += 92) {
      ctx.fillRect(rx, 0, 22, 124);
      ctx.fillRect(rx + 8, 0, 10, 124);
    }
    // Background kelp silhouettes
    ctx.fillStyle = 'rgba(20, 110, 120, 0.35)';
    for (let kx = 14; kx < CANVAS_W; kx += 76) {
      ctx.fillRect(kx, 48, 4, 80);
      ctx.fillRect(kx + 10, 62, 4, 66);
    }
  } else if (wallStyle === 'garden_bunny') {
    // Sunny sky upper wall + picket fence wainscoting
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fillRect(36, 14, 34, 8);
    ctx.fillRect(280, 20, 42, 9);
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 88, CANVAS_W, 40);
    // Cute wooden picket fence
    ctx.fillStyle = '#e8b878';
    ctx.fillRect(0, 92, CANVAS_W, 6);
    for (let fx = 8; fx < CANVAS_W; fx += 24) {
      ctx.fillStyle = '#fff5e0';
      ctx.fillRect(fx, 86, 12, 40);
      ctx.fillStyle = '#d9b589';
      ctx.fillRect(fx, 86, 12, 2);
    }
  } else if (wallStyle === 'ice_penguin') {
    // Ice brick rows & icicles along ceiling
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for (let row = 0; row < 4; row++) {
      const py = row * 22;
      ctx.fillRect(0, py + 21, CANVAS_W, 1);
      for (let bx = (row % 2) * 20; bx < CANVAS_W; bx += 40) {
        ctx.fillRect(bx, py, 1, 22);
      }
    }
    // Ceiling icicles
    ctx.fillStyle = '#e6f7ff';
    for (let ix = 10; ix < CANVAS_W; ix += 28) {
      ctx.fillRect(ix, 0, 6, 8 + ((ix * 7) % 9));
      ctx.fillRect(ix + 2, 8, 2, 6);
    }
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 88, CANVAS_W, 40);
  } else if (wallStyle === 'pool_duck') {
    // Crisp aquatic tile grid on wall
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 0, CANVAS_W, 124);
    ctx.fillStyle = wallTheme.wallTop;
    ctx.fillRect(0, 0, CANVAS_W, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let ty = 24; ty < 124; ty += 16) ctx.fillRect(0, ty, CANVAS_W, 1);
    for (let tx = 0; tx < CANVAS_W; tx += 16) ctx.fillRect(tx, 24, 1, 100);
  } else if (wallStyle === 'cabin_bear' || wallStyle === 'wood_corgi') {
    // Warm horizontal timber logs / wooden wainscoting
    ctx.fillStyle = 'rgba(85, 42, 16, 0.14)';
    for (let ly = 18; ly < 88; ly += 18) ctx.fillRect(0, ly, CANVAS_W, 2);
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 88, CANVAS_W, 40);
    ctx.fillStyle = 'rgba(110, 56, 24, 0.12)';
    for (let wx = 12; wx < CANVAS_W; wx += 24) ctx.fillRect(wx, 88, 2, 40);
  } else if (wallStyle === 'bamboo_panda') {
    // Tranquil courtyard cream wall with wooden shoji frame panels
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 12, CANVAS_W, 114);
    ctx.fillStyle = wallTheme.wallTop;
    ctx.fillRect(0, 0, CANVAS_W, 16);
    ctx.fillStyle = 'rgba(90, 130, 60, 0.18)';
    for (let sx = 40; sx < CANVAS_W; sx += 120) {
      ctx.fillRect(sx, 16, 4, 110);
    }
  } else {
    // Classic / Pastel Kitty / Starlight vertical stripe wallpaper
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let sx = 0; sx < CANVAS_W; sx += 16) {
      ctx.fillRect(sx, 0, 8, 88);
    }
    ctx.fillStyle = wallTheme.wallBottom;
    ctx.fillRect(0, 88, CANVAS_W, 40);
  }

  ctx.fillStyle = wallTheme.trim;
  ctx.fillRect(0, 86, CANVAS_W, 4);
  ctx.fillRect(0, 124, CANVAS_W, 4);

  // 2. Wooden / meadow / aquatic / ice / tatami floorboards
  ctx.fillStyle = floorTheme.floorA;
  ctx.fillRect(0, FLOOR_TOP_Y, CANVAS_W, FLOOR_HEIGHT);

  if (floorStyle === 'garden_bunny') {
    // Lush grass meadow blades & tiny pixel daisies
    for (let gx = 0; gx < CANVAS_W; gx += 18) {
      ctx.fillStyle = floorTheme.floorB;
      ctx.fillRect(gx, FLOOR_TOP_Y + ((gx * 7) % 110), 8, 4);
      if (gx % 54 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(gx + 6, FLOOR_TOP_Y + 24 + (gx % 60), 3, 3);
        ctx.fillStyle = '#ffe04d';
        ctx.fillRect(gx + 7, FLOOR_TOP_Y + 25 + (gx % 60), 1, 1);
      }
    }
  } else if (floorStyle === 'pool_duck' || floorStyle === 'ice_penguin') {
    // Clean checkerboard ceramic / ice tiles
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 24; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? floorTheme.floorA : floorTheme.floorB;
        ctx.fillRect(col * 20, FLOOR_TOP_Y + row * 18, 20, 18);
      }
    }
  } else if (floorStyle === 'burrow_hamster') {
    // Warm golden wood shavings bedding flecks
    for (let row = 0; row < 10; row++) {
      const py = FLOOR_TOP_Y + row * 15;
      ctx.fillStyle = row % 2 === 0 ? floorTheme.floorA : floorTheme.floorB;
      ctx.fillRect(0, py, CANVAS_W, 14);
      ctx.fillStyle = '#fff2c2';
      for (let fx = (row * 19) % 32; fx < CANVAS_W; fx += 36) {
        ctx.fillRect(fx, py + 4, 4, 2);
      }
    }
  } else {
    for (let row = 0; row < 10; row++) {
      const py = FLOOR_TOP_Y + row * 15;
      ctx.fillStyle = row % 2 === 0 ? floorTheme.floorA : floorTheme.floorB;
      ctx.fillRect(0, py, CANVAS_W, 14);
      ctx.fillStyle = 'rgba(40, 18, 12, 0.2)';
      ctx.fillRect(0, py + 14, CANVAS_W, 1);
      const offset = (row % 2) * 32;
      for (let px = offset; px < CANVAS_W; px += 64) {
        ctx.fillRect(px, py, 1, 14);
      }
    }
  }

  // 3. Wall furniture & Windows
  const wallItems = opts.layout.filter((p) => FURNITURE_MAP[p.itemId]?.placement === 'wall');
  for (const item of wallItems) {
    drawFurniturePiece(
      ctx,
      item,
      opts.timeSec,
      opts.isNight,
      item.uid === opts.selectedUid ? 'selected' : null
    );
  }

  // 4. Rugs (floor level 0)
  const rugItems = opts.layout.filter((p) => FURNITURE_MAP[p.itemId]?.placement === 'rug');
  for (const item of rugItems) {
    drawFurniturePiece(
      ctx,
      item,
      opts.timeSec,
      opts.isNight,
      item.uid === opts.selectedUid ? 'selected' : null
    );
  }

  // 5. Placement grid overlay if in Furniture Editor mode
  if (opts.editMode) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= ROOM_GRID_COLS; gx++) {
      ctx.beginPath();
      ctx.moveTo(gx * CELL_W, 10);
      ctx.lineTo(gx * CELL_W, CANVAS_H);
      ctx.stroke();
    }
    for (let gy = 0; gy <= ROOM_FLOOR_ROWS; gy++) {
      const y = FLOOR_TOP_Y + gy * FLOOR_CELL_H;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }

    if (opts.hoverGrid) {
      const gPos = gridToScreen(opts.hoverGrid.gridX, opts.hoverGrid.gridY, opts.hoverGrid.placement);
      ctx.fillStyle = opts.hoverGrid.canPlace
        ? 'rgba(105, 224, 100, 0.38)'
        : 'rgba(255, 84, 104, 0.42)';
      ctx.fillRect(
        gPos.x,
        gPos.y,
        opts.hoverGrid.width * gPos.cellW,
        opts.hoverGrid.height * gPos.cellH
      );
      ctx.strokeStyle = opts.hoverGrid.canPlace ? '#8aff82' : '#ff6b80';
      ctx.lineWidth = 2;
      ctx.strokeRect(
        gPos.x,
        gPos.y,
        opts.hoverGrid.width * gPos.cellW,
        opts.hoverGrid.height * gPos.cellH
      );
    }
  }

  // 6. Depth-sorted floor furniture + active pet + secondary companion
  const floorItems = opts.layout
    .filter((p) => FURNITURE_MAP[p.itemId]?.placement === 'floor')
    .map((p) => {
      const def = FURNITURE_MAP[p.itemId];
      const pos = gridToScreen(p.gridX, p.gridY, 'floor');
      return {
        sortY: pos.y + (def?.height || 1) * pos.cellH,
        placed: p
      };
    });

  // Secondary companion lounging on cat tree if player owns >= 2 pets!
  const catTree = opts.layout.find((p) => p.itemId === 'furn_cat_tree_tall');
  const companion = opts.secondaryPets[0];

  type Renderable =
    | { kind: 'furn'; sortY: number; placed: PlacedFurniture }
    | { kind: 'pet'; sortY: number }
    | { kind: 'companion'; sortY: number };

  const renderables: Renderable[] = [
    ...floorItems.map((f) => ({ kind: 'furn' as const, sortY: f.sortY, placed: f.placed })),
    { kind: 'pet' as const, sortY: opts.sim.petY + 10 }
  ];

  if (companion && catTree) {
    const pos = gridToScreen(catTree.gridX, catTree.gridY, 'floor');
    renderables.push({ kind: 'companion', sortY: pos.y + 3 * pos.cellH + 1 });
  }

  renderables.sort((a, b) => a.sortY - b.sortY);

  for (const r of renderables) {
    if (r.kind === 'furn') {
      drawFurniturePiece(
        ctx,
        r.placed,
        opts.timeSec,
        opts.isNight,
        r.placed.uid === opts.selectedUid ? 'selected' : null,
        opts.sim.activeFurnEffect
      );
    } else if (r.kind === 'companion' && companion && catTree) {
      const pos = gridToScreen(catTree.gridX, catTree.gridY, 'floor');
      const frameIdx = Math.floor(opts.timeSec * 2) % 4;
      const spr = getPetSpriteFrame(companion.speciesId, companion.stage, 'sleep', frameIdx, true);
      ctx.drawImage(spr, pos.x + 12, pos.y - 36, 40, 40);
    } else if (r.kind === 'pet') {
      drawActivePetInRoom(ctx, opts.activePet, opts.sim, opts.timeSec);
    }
  }

  // 7. Ambient lighting preset + room biome ambient particles (snow/bubbles/petals/fireflies)
  const lightingPreset = opts.lightingPreset || 'auto';
  if (lightingPreset === 'dreamy' || (lightingPreset === 'auto' && opts.isNight)) {
    ctx.fillStyle = 'rgba(20, 14, 52, 0.22)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  } else if (lightingPreset === 'warm') {
    ctx.fillStyle = 'rgba(255, 196, 110, 0.16)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  } else if (lightingPreset === 'bright') {
    ctx.fillStyle = 'rgba(255, 252, 235, 0.1)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }
  ctx.fillStyle = baseTheme.ambientTint;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Biome ambient motes (bubbles, snow, petals, leaves, fireflies) + seasonal overlay
  const effect = opts.activeEventId
    ? opts.activeEventId === 'event_christmas'
      ? 'snow'
      : opts.activeEventId === 'event_spring'
      ? 'petals'
      : 'sparkles'
    : baseTheme.ambientEffect || 'none';

  if (effect !== 'none') {
    for (let i = 0; i < 14; i++) {
      if (effect === 'bubbles') {
        const mx = ((i * 53 + Math.sin(opts.timeSec + i) * 8) % (CANVAS_W - 20)) + 10;
        const my = CANVAS_H - 12 - (((i * 29 + opts.timeSec * (16 + (i % 4) * 3)) % (CANVAS_H - 28)));
        ctx.fillStyle = 'rgba(205, 248, 255, 0.6)';
        ctx.fillRect(Math.round(mx), Math.round(my), 3, 3);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(mx), Math.round(my), 1, 1);
      } else {
        const moteColor =
          effect === 'snow'
            ? '#ffffff'
            : effect === 'petals'
            ? '#ffb8d6'
            : effect === 'leaves'
            ? '#9be67e'
            : effect === 'fireflies'
            ? '#ffe870'
            : '#ffe885';
        ctx.fillStyle = moteColor;
        const mx = ((i * 59 + opts.timeSec * (effect === 'fireflies' ? 6 : 14)) % (CANVAS_W - 20)) + 10;
        const my = ((i * 37 + opts.timeSec * (effect === 'fireflies' ? 5 : 10 + (i % 4) * 3)) % (CANVAS_H - 40)) + 15;
        ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
      }
    }
  }

  // 8. Floating reaction particles
  for (const pt of opts.sim.particles) {
    const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    const px = Math.round(pt.x);
    const py = Math.round(pt.y);
    if (pt.kind === 'heart') {
      ctx.fillStyle = '#2d1a3d';
      ctx.fillRect(px - 1, py - 1, 7, 6);
      ctx.fillStyle = pt.color;
      ctx.fillRect(px, py, 2, 2);
      ctx.fillRect(px + 3, py, 2, 2);
      ctx.fillRect(px, py + 2, 5, 2);
      ctx.fillRect(px + 1, py + 4, 3, 1);
    } else if (pt.kind === 'bubble') {
      ctx.fillStyle = pt.color;
      ctx.fillRect(px, py, 5, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px + 1, py + 1, 2, 2);
    } else if (pt.kind === 'zzz') {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px Silkscreen, monospace';
      ctx.fillText('Z', px, py);
    } else {
      ctx.fillStyle = pt.color;
      ctx.fillRect(px, py, 3, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px + 1, py + 1, 1, 1);
    }
    ctx.restore();
  }

  // 9. Pet speech bubble inside canvas (crisp pixel box matching reference!)
  if (opts.sim.speechText && opts.sim.speechTimer > 0) {
    const species = PET_SPECIES_MAP[opts.activePet.speciesId];
    const name = opts.activePet.nickname || species?.name.zh || 'Pet';
    const text = opts.sim.speechText;
    const bx = Math.max(12, Math.min(CANVAS_W - 165, Math.round(opts.sim.petX + 34)));
    const by = Math.max(20, Math.round(opts.sim.petY - 46));
    const bw = Math.min(156, Math.max(96, text.length * 9 + 20));
    const bh = 32;

    ctx.fillStyle = '#3a2449';
    ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#fffaf5';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#e7dcfa';
    ctx.fillRect(bx, by + bh - 3, bw, 3);

    ctx.fillStyle = '#7d59a8';
    ctx.font = 'bold 9px "Noto Sans SC", sans-serif';
    ctx.fillText(name, bx + 7, by + 11);

    ctx.fillStyle = '#352047';
    ctx.font = '9px "Noto Sans SC", sans-serif';
    ctx.fillText(text.slice(0, 16), bx + 7, by + 24);
  }
}

function drawActivePetInRoom(
  ctx: CanvasRenderingContext2D,
  pet: OwnedPet,
  sim: RoomSimState,
  timeSec: number
) {
  const scale = pet.stage === 'baby' ? 1.55 : pet.stage === 'teen' ? 1.78 : 2.0;
  const spriteSize = 36 * scale;
  const drawX = Math.round(sim.petX - spriteSize / 2);
  const drawY = Math.round(sim.petY - spriteSize + 8);

  // Soft elliptical shadow
  ctx.fillStyle = 'rgba(35, 16, 52, 0.28)';
  ctx.fillRect(Math.round(sim.petX - 16), Math.round(sim.petY + 3), 32, 6);

  const fps = sim.animState === 'run' || sim.animState === 'play' ? 7 : 3.5;
  const frameIdx = Math.floor(timeSec * fps) % 4;
  const spr = getPetSpriteFrame(
    pet.speciesId,
    pet.stage,
    sim.animState,
    frameIdx,
    sim.isBlinking
  );

  ctx.save();
  if (!sim.facingRight) {
    ctx.translate(sim.petX, 0);
    ctx.scale(-1, 1);
    ctx.translate(-sim.petX, 0);
  }

  ctx.drawImage(spr, drawX, drawY, spriteSize, spriteSize);

  const bobY =
    sim.animState === 'happy' || sim.animState === 'play'
      ? frameIdx % 2 === 1
        ? -2
        : 0
      : frameIdx === 2
      ? 1
      : 0;
  drawEquippedFashionOverlay(
    ctx,
    pet.equipped,
    drawX,
    drawY,
    scale,
    bobY,
    sim.animState === 'sleep'
  );
  ctx.restore();

  // Floating heart speech bubble above pet when happy/interacting
  if (sim.animState === 'happy' || sim.animState === 'interact') {
    const floatY = Math.round(drawY - 8 + Math.sin(timeSec * 5) * 2);
    const bx = Math.round(sim.petX + 16);
    ctx.fillStyle = '#3a2449';
    ctx.fillRect(bx - 1, floatY - 1, 18, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx, floatY, 16, 14);
    ctx.fillStyle = '#ff5989';
    ctx.fillRect(bx + 4, floatY + 4, 3, 3);
    ctx.fillRect(bx + 9, floatY + 4, 3, 3);
    ctx.fillRect(bx + 4, floatY + 6, 8, 3);
    ctx.fillRect(bx + 6, floatY + 9, 4, 2);
  }
}
