import { CLOTHING_MAP } from '../data/fashion';
import { FOOD_MAP } from '../data/foods';
import { FURNITURE_MAP, TOY_MAP } from '../data/furniture';
import { PET_SPECIES_MAP } from '../data/pets';
import {
  EquippedFashion,
  GrowthStage,
  PetAnimState,
  PetSpecies
} from '../types/game';

/**
 * Crisp offscreen pixel-art synthesis & sprite-sheet cache.
 * Zero blurry stretching: all primitives are snapped to integer pixel coordinates.
 */

const spriteCache = new Map<string, HTMLCanvasElement>();
const iconDataUrlCache = new Map<string, string>();

function px(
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

function outlinedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  outline: string
) {
  px(ctx, x - 1, y, w + 2, h, outline);
  px(ctx, x, y - 1, w, h + 2, outline);
  px(ctx, x, y, w, h, fill);
}

function outlinedEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  outline: string
) {
  const minX = Math.floor(cx - rx - 1);
  const maxX = Math.ceil(cx + rx + 1);
  const minY = Math.floor(cy - ry - 1);
  const maxY = Math.ceil(cy + ry + 1);

  const inside = (x: number, y: number) => {
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    return dx * dx + dy * dy <= 1;
  };

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (inside(x, y)) {
        px(ctx, x, y, 1, 1, fill);
      } else if (
        inside(x - 1, y) ||
        inside(x + 1, y) ||
        inside(x, y - 1) ||
        inside(x, y + 1)
      ) {
        px(ctx, x, y, 1, 1, outline);
      }
    }
  }
}

export function getPetFrameCount(state: PetAnimState): number {
  switch (state) {
    case 'walk':
    case 'run':
    case 'play':
      return 4;
    case 'eat':
    case 'drink':
    case 'bath':
    case 'happy':
    case 'grow':
    case 'interact':
      return 4;
    case 'sleep':
    case 'idle':
    case 'sit':
    case 'sad':
    case 'surprise':
    default:
      return 4;
  }
}

/**
 * Generates and caches a 32x32 base pixel sprite frame for any of the 36 pets,
 * across all 3 growth stages and 14 animation states.
 */
export function getPetSpriteFrame(
  speciesId: string,
  stage: GrowthStage,
  state: PetAnimState,
  frameIdx: number,
  blink: boolean = false
): HTMLCanvasElement {
  const f = frameIdx % 4;
  const key = `${speciesId}|${stage}|${state}|${f}|${blink ? 1 : 0}`;
  const cached = spriteCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 36;
  canvas.height = 36;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const species = PET_SPECIES_MAP[speciesId] || PET_SPECIES_MAP.cat_ragdoll;
  drawPetPixelBase(ctx, species, stage, state, f, blink);

  spriteCache.set(key, canvas);
  return canvas;
}

function drawPetPixelBase(
  ctx: CanvasRenderingContext2D,
  species: PetSpecies,
  stage: GrowthStage,
  state: PetAnimState,
  frame: number,
  blink: boolean
) {
  const pal = species.palette;
  const isSleep = state === 'sleep';
  const isSit = state === 'sit' || state === 'eat' || state === 'drink' || state === 'bath';
  const isMoving = state === 'walk' || state === 'run' || state === 'play';
  const bobY =
    state === 'happy' || state === 'play' || state === 'grow'
      ? frame === 1 || frame === 3
        ? -2
        : 0
      : state === 'run'
      ? frame % 2 === 0
        ? -2
        : 0
      : state === 'walk'
      ? frame % 2 === 1
        ? -1
        : 0
      : state === 'eat' || state === 'drink'
      ? frame % 2 === 1
        ? 1
        : 0
      : frame === 2
      ? 1
      : 0;

  const stageScale = stage === 'baby' ? 0 : stage === 'teen' ? 1 : 2;
  const cx = 18;
  const bodyCy = (isSleep ? 26 : 24) + bobY;
  const headCy = (isSleep ? 22 : isSit ? 16 : 15) + bobY - (stage === 'adult' ? 1 : 0);

  // Tail behind body
  const tailWag = frame === 1 ? -2 : frame === 3 ? 2 : 0;
  if (species.bodyStyle === 'dog_pointed' || species.bodyStyle === 'dog_corgi') {
    // Curled / wagging dog tail
    outlinedEllipse(ctx, cx - 7, bodyCy - 2 + tailWag * 0.5, 3, 2, pal.secondary, pal.outline);
  } else if (species.bodyStyle === 'fantasy_fox') {
    // Big fluffy tail
    outlinedEllipse(ctx, cx - 8, bodyCy - 1 + tailWag * 0.5, 4, 4, pal.primary, pal.outline);
    px(ctx, cx - 10, bodyCy - 2 + tailWag * 0.5, 3, 3, pal.accent);
  } else if (species.bodyStyle.startsWith('rabbit')) {
    outlinedEllipse(ctx, cx - 6, bodyCy + 2, 2.2, 2.2, pal.belly, pal.outline);
  } else if (species.bodyStyle === 'aquatic_seal' || species.bodyStyle === 'aquatic_axolotl') {
    outlinedEllipse(ctx, cx - 8, bodyCy + 2 + tailWag * 0.4, 4, 2, pal.secondary, pal.outline);
  } else if (!species.bodyStyle.startsWith('bird') && species.bodyStyle !== 'fantasy_slime') {
    // Expressive curved cat/bear/dragon tail
    px(ctx, cx - 9, bodyCy + 1, 4, 2, pal.outline);
    px(ctx, cx - 10, bodyCy - 2 + tailWag * 0.5, 3, 4, pal.outline);
    px(ctx, cx - 8, bodyCy + 1, 3, 1, pal.secondary);
    px(ctx, cx - 9, bodyCy - 1 + tailWag * 0.5, 2, 3, pal.secondary);
  }

  // Body
  if (isSleep) {
    outlinedEllipse(ctx, cx, bodyCy + 1, 8 + stageScale * 0.5, 4.5, pal.primary, pal.outline);
    px(ctx, cx - 4, bodyCy + 1, 8, 2, pal.belly);
  } else if (species.bodyStyle === 'fantasy_slime') {
    const squash = frame % 2 === 1 ? 1 : 0;
    outlinedEllipse(ctx, cx, 23 + bobY, 8 + squash, 6 - squash * 0.5, pal.primary, pal.outline);
    px(ctx, cx - 4, 20 + bobY, 4, 2, pal.accent);
    // Sprout on slime head
    px(ctx, cx, 14 + bobY, 1, 3, pal.outline);
    px(ctx, cx - 2, 13 + bobY, 2, 2, pal.earInner);
    px(ctx, cx + 1, 13 + bobY, 2, 2, pal.earInner);
  } else if (species.bodyStyle === 'aquatic_seal') {
    outlinedEllipse(ctx, cx, bodyCy, 8 + stageScale * 0.5, 5, pal.primary, pal.outline);
    px(ctx, cx - 4, bodyCy + 1, 8, 3, pal.belly);
    // Flippers
    outlinedRect(ctx, cx - 7, bodyCy + 3, 3, 2, pal.secondary, pal.outline);
    outlinedRect(ctx, cx + 4, bodyCy + 3, 3, 2, pal.secondary, pal.outline);
  } else {
    const bw = 5.5 + stageScale * 0.6;
    const bh = isSit ? 5.5 : 5 + stageScale * 0.4;
    outlinedEllipse(ctx, cx, bodyCy, bw, bh, pal.primary, pal.outline);
    // Belly patch
    px(ctx, cx - 3, bodyCy - 1, 6, 4, pal.belly);

    // Panda / special markings
    if (species.bodyStyle === 'bear_panda') {
      px(ctx, cx - 5, bodyCy - 3, 10, 2, pal.secondary);
    }
    if (species.bodyStyle.startsWith('bird')) {
      // Cute wings
      const wingFlap = state === 'happy' || state === 'play' ? (frame % 2 === 0 ? -2 : 0) : 0;
      outlinedRect(ctx, cx - 7, bodyCy - 2 + wingFlap, 3, 4, pal.secondary, pal.outline);
      outlinedRect(ctx, cx + 4, bodyCy - 2 + wingFlap, 3, 4, pal.secondary, pal.outline);
    }
    if (species.bodyStyle === 'fantasy_dragon') {
      // Little wings
      const flap = frame % 2 === 0 ? -1 : 0;
      outlinedRect(ctx, cx - 8, bodyCy - 4 + flap, 3, 4, pal.accent, pal.outline);
      outlinedRect(ctx, cx + 5, bodyCy - 4 + flap, 3, 4, pal.accent, pal.outline);
    }

    // Paws / Feet
    const stepA = isMoving ? (frame === 0 || frame === 1 ? -1 : 1) : 0;
    const stepB = isMoving ? (frame === 2 || frame === 3 ? -1 : 1) : 0;
    const pawFill = species.id === 'cat_ragdoll' ? '#ffffff' : pal.secondary === '#ffffff' ? pal.primary : pal.accent;
    outlinedRect(ctx, cx - 5, bodyCy + 4 + stepA, 3, 2, pawFill, pal.outline);
    outlinedRect(ctx, cx + 2, bodyCy + 4 + stepB, 3, 2, pawFill, pal.outline);
    if (isSit) {
      outlinedRect(ctx, cx - 3, bodyCy + 3, 2, 3, pawFill, pal.outline);
      outlinedRect(ctx, cx + 1, bodyCy + 3, 2, 3, pawFill, pal.outline);
    }
  }

  // Head (unless slime which is one blob)
  if (species.bodyStyle !== 'fantasy_slime') {
    const headRx = 7.5 + (stage === 'adult' ? 0.8 : 0);
    const headRy = 6 + (stage === 'adult' ? 0.6 : 0);
    outlinedEllipse(ctx, cx, headCy, headRx, headRy, pal.primary, pal.outline);

    // Ears / Horns / Gills / Crest
    if (species.bodyStyle === 'cat_pointed' || species.bodyStyle === 'cat_fluffy' || species.bodyStyle === 'dog_pointed' || species.bodyStyle === 'dog_corgi' || species.bodyStyle === 'fantasy_fox') {
      const earH = species.bodyStyle === 'dog_corgi' ? 5 : 4;
      // Tapered triangular left ear
      px(ctx, cx - 7, headCy - 3 - earH, 4, earH, pal.outline);
      px(ctx, cx - 6, headCy - 5 - earH, 2, 2, pal.outline);
      px(ctx, cx - 6, headCy - 4 - earH, 2, earH + 1, pal.secondary);
      px(ctx, cx - 5, headCy - 2 - earH, 1, 2, pal.earInner);
      // Tapered triangular right ear
      px(ctx, cx + 3, headCy - 3 - earH, 4, earH, pal.outline);
      px(ctx, cx + 4, headCy - 5 - earH, 2, 2, pal.outline);
      px(ctx, cx + 4, headCy - 4 - earH, 2, earH + 1, pal.secondary);
      px(ctx, cx + 4, headCy - 2 - earH, 1, 2, pal.earInner);
    } else if (species.bodyStyle === 'cat_lop' || species.bodyStyle === 'dog_floppy' || species.bodyStyle === 'rabbit_lop') {
      const dropLen = species.bodyStyle === 'rabbit_lop' ? 7 : 5;
      outlinedRect(ctx, cx - 9, headCy - 3, 3, dropLen, pal.secondary, pal.outline);
      outlinedRect(ctx, cx + 6, headCy - 3, 3, dropLen, pal.secondary, pal.outline);
    } else if (species.bodyStyle === 'rabbit_upright') {
      const earLen = 6 + stageScale;
      outlinedRect(ctx, cx - 5, headCy - 5 - earLen, 3, earLen, pal.primary, pal.outline);
      px(ctx, cx - 4, headCy - 4 - earLen, 1, earLen - 2, pal.earInner);
      outlinedRect(ctx, cx + 2, headCy - 5 - earLen, 3, earLen, pal.primary, pal.outline);
      px(ctx, cx + 3, headCy - 4 - earLen, 1, earLen - 2, pal.earInner);
    } else if (species.bodyStyle === 'bear_round' || species.bodyStyle === 'bear_panda' || species.bodyStyle === 'aquatic_otter' || species.bodyStyle === 'rodent_hamster') {
      outlinedEllipse(ctx, cx - 6, headCy - 5, 2.5, 2.5, pal.secondary, pal.outline);
      px(ctx, cx - 6, headCy - 5, 1, 1, pal.earInner);
      outlinedEllipse(ctx, cx + 6, headCy - 5, 2.5, 2.5, pal.secondary, pal.outline);
      px(ctx, cx + 6, headCy - 5, 1, 1, pal.earInner);
      if (species.bodyStyle === 'rodent_hamster') {
        // Plump puffy hamster cheeks
        px(ctx, cx - 7, headCy + 1, 3, 3, pal.belly);
        px(ctx, cx + 4, headCy + 1, 3, 3, pal.belly);
      }
    } else if (species.bodyStyle === 'bird_crest') {
      px(ctx, cx - 1, headCy - 10, 3, 4, pal.outline);
      px(ctx, cx, headCy - 9, 2, 3, pal.accent);
      px(ctx, cx + 2, headCy - 8, 2, 2, pal.accent);
    } else if (species.bodyStyle === 'fantasy_dragon') {
      outlinedRect(ctx, cx - 5, headCy - 9, 2, 3, pal.accent, pal.outline);
      outlinedRect(ctx, cx + 3, headCy - 9, 2, 3, pal.accent, pal.outline);
    } else if (species.bodyStyle === 'fantasy_unicorn') {
      outlinedRect(ctx, cx - 4, headCy - 8, 2, 3, pal.primary, pal.outline);
      outlinedRect(ctx, cx + 2, headCy - 8, 2, 3, pal.primary, pal.outline);
      // Golden horn + rainbow mane tuft
      px(ctx, cx - 1, headCy - 11, 2, 5, '#ffd84d');
      px(ctx, cx - 2, headCy - 7, 2, 2, pal.secondary);
      px(ctx, cx + 1, headCy - 7, 2, 2, pal.accent);
    } else if (species.bodyStyle === 'aquatic_axolotl') {
      // Feathery side gills
      px(ctx, cx - 11, headCy - 2, 3, 1, pal.earInner);
      px(ctx, cx - 11, headCy, 3, 1, pal.earInner);
      px(ctx, cx - 11, headCy + 2, 3, 1, pal.earInner);
      px(ctx, cx + 8, headCy - 2, 3, 1, pal.earInner);
      px(ctx, cx + 8, headCy, 3, 1, pal.earInner);
      px(ctx, cx + 8, headCy + 2, 3, 1, pal.earInner);
    }

    // Ragdoll / Siamese / Panda facial masks
    if (species.id === 'cat_ragdoll') {
      // Soft rounded Ragdoll bicolor mask framing the eyes with an inverted-V white blaze
      px(ctx, cx - 6, headCy - 4, 4, 2, pal.secondary);
      px(ctx, cx - 7, headCy - 2, 4, 3, pal.secondary);
      px(ctx, cx + 2, headCy - 4, 4, 2, pal.secondary);
      px(ctx, cx + 3, headCy - 2, 4, 3, pal.secondary);
      px(ctx, cx - 2, headCy - 4, 4, 6, '#ffffff');
      px(ctx, cx - 4, headCy + 1, 8, 3, '#ffffff');
    } else if (species.id === 'cat_siamese') {
      px(ctx, cx - 4, headCy - 2, 8, 5, pal.secondary);
    } else if (species.id === 'cat_calico') {
      px(ctx, cx - 6, headCy - 5, 5, 4, pal.secondary);
      px(ctx, cx + 2, headCy - 5, 4, 3, pal.accent);
    } else if (species.bodyStyle === 'bear_panda') {
      px(ctx, cx - 5, headCy - 2, 3, 3, pal.secondary);
      px(ctx, cx + 2, headCy - 2, 3, 3, pal.secondary);
    } else if (species.id === 'dog_dalmatian') {
      px(ctx, cx - 5, headCy - 3, 3, 3, pal.secondary);
      px(ctx, cx + 3, headCy + 1, 2, 2, pal.secondary);
    } else if (species.id === 'dog_corgi' || species.id === 'dog_shiba' || species.id === 'dog_husky') {
      px(ctx, cx - 4, headCy + 1, 8, 4, pal.belly);
    } else if (species.id === 'aquatic_penguin') {
      px(ctx, cx - 5, headCy - 1, 10, 5, pal.belly);
    }

    // Adult stage fluff / crown sparkle accent
    if (stage === 'adult') {
      px(ctx, cx - 1, headCy - 6, 2, 1, pal.accent);
    }
  }

  // Facial expressions
  const faceY = species.bodyStyle === 'fantasy_slime' ? 22 + bobY : headCy;
  // Rosy cheeks
  px(ctx, cx - 6, faceY + 2, 2, 1, pal.cheek);
  px(ctx, cx + 4, faceY + 2, 2, 1, pal.cheek);

  if (isSleep || blink) {
    // Closed peaceful eyes
    px(ctx, cx - 4, faceY, 2, 1, pal.outline);
    px(ctx, cx + 2, faceY, 2, 1, pal.outline);
  } else if (state === 'happy' || state === 'interact' || state === 'grow') {
    // Happy curved eyes ^ ^
    px(ctx, cx - 4, faceY, 1, 1, pal.outline);
    px(ctx, cx - 3, faceY - 1, 1, 1, pal.outline);
    px(ctx, cx - 2, faceY, 1, 1, pal.outline);
    px(ctx, cx + 2, faceY, 1, 1, pal.outline);
    px(ctx, cx + 3, faceY - 1, 1, 1, pal.outline);
    px(ctx, cx + 4, faceY, 1, 1, pal.outline);
  } else if (state === 'surprise') {
    // Wide startled eyes
    px(ctx, cx - 4, faceY - 1, 2, 3, '#ffffff');
    px(ctx, cx - 4, faceY, 1, 2, pal.outline);
    px(ctx, cx + 2, faceY - 1, 2, 3, '#ffffff');
    px(ctx, cx + 3, faceY, 1, 2, pal.outline);
  } else if (state === 'sad') {
    px(ctx, cx - 4, faceY, 2, 2, pal.outline);
    px(ctx, cx + 2, faceY, 2, 2, pal.outline);
    px(ctx, cx - 4, faceY + 2, 1, 2, '#6bd4ff'); // tiny tear
  } else {
    // Bright crisp pixel eyes with white catchlight
    px(ctx, cx - 4, faceY - 1, 2, 2, pal.eye);
    px(ctx, cx - 4, faceY - 1, 1, 1, '#ffffff');
    px(ctx, cx + 2, faceY - 1, 2, 2, pal.eye);
    px(ctx, cx + 2, faceY - 1, 1, 1, '#ffffff');
  }

  // Nose / Beak / Mouth
  if (species.bodyStyle.startsWith('bird')) {
    px(ctx, cx - 1, faceY + 1, 3, 2, '#ff9f38');
    px(ctx, cx, faceY + 2, 1, 1, '#ffd86b');
  } else {
    px(ctx, cx - 1, faceY + 1, 2, 1, '#ff7da0');
    if (state === 'eat' || state === 'happy' || state === 'surprise') {
      px(ctx, cx - 1, faceY + 2, 2, 2, '#eb5c7e');
    } else {
      px(ctx, cx - 1, faceY + 2, 1, 1, pal.outline);
      px(ctx, cx + 1, faceY + 2, 1, 1, pal.outline);
    }
  }
}

/**
 * Draws equipped fashion layers directly on top of the 36x36 pet canvas
 * so hats sit on head, glasses on eyes, clothes on torso, shoes on paws.
 */
export function drawEquippedFashionOverlay(
  ctx: CanvasRenderingContext2D,
  equipped: EquippedFashion,
  x: number,
  y: number,
  scale: number,
  bobY: number = 0,
  isSleep: boolean = false
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const cx = 18;
  const headY = (isSleep ? 22 : 15) + bobY;
  const bodyY = (isSleep ? 26 : 24) + bobY;

  // Special Costume (full overlay)
  if (equipped.costume && CLOTHING_MAP[equipped.costume]) {
    const item = CLOTHING_MAP[equipped.costume];
    const [c1, c2, c3] = item.colors;
    outlinedRect(ctx, cx - 6, bodyY - 3, 12, 7, c1, '#2b1b38');
    px(ctx, cx - 4, bodyY - 1, 8, 2, c2);
    px(ctx, cx - 1, bodyY, 2, 2, c3);
    if (item.styleTag === 'bee' || item.styleTag === 'astronaut' || item.styleTag === 'mage') {
      outlinedRect(ctx, cx - 5, headY - 8, 10, 3, c1, '#2b1b38');
      px(ctx, cx - 2, headY - 9, 4, 2, c3);
    }
  }

  // Clothes (Torso)
  if (equipped.clothes && CLOTHING_MAP[equipped.clothes]) {
    const item = CLOTHING_MAP[equipped.clothes];
    const [c1, c2, c3] = item.colors;
    outlinedRect(ctx, cx - 5, bodyY - 2, 10, 6, c1, '#2b1b38');
    px(ctx, cx - 2, bodyY - 1, 4, 3, c2);
    px(ctx, cx - 1, bodyY, 2, 1, c3);
  }

  // Accessories (Scarf / Wings / Bowtie)
  if (equipped.accessory && CLOTHING_MAP[equipped.accessory]) {
    const item = CLOTHING_MAP[equipped.accessory];
    const [c1, c2] = item.colors;
    if (item.styleTag.includes('wings')) {
      outlinedRect(ctx, cx - 11, bodyY - 4, 4, 5, c1, '#2b1b38');
      outlinedRect(ctx, cx + 7, bodyY - 4, 4, 5, c1, '#2b1b38');
    } else {
      outlinedRect(ctx, cx - 4, bodyY - 3, 8, 2, c1, '#2b1b38');
      px(ctx, cx - 1, bodyY - 1, 2, 3, c2);
    }
  }

  // Shoes (Paws)
  if (equipped.shoes && CLOTHING_MAP[equipped.shoes] && !isSleep) {
    const item = CLOTHING_MAP[equipped.shoes];
    const [c1, c2] = item.colors;
    outlinedRect(ctx, cx - 5, bodyY + 4, 3, 2, c1, '#2b1b38');
    px(ctx, cx - 5, bodyY + 5, 3, 1, c2);
    outlinedRect(ctx, cx + 2, bodyY + 4, 3, 2, c1, '#2b1b38');
    px(ctx, cx + 2, bodyY + 5, 3, 1, c2);
  }

  // Glasses (Eyes)
  if (equipped.glasses && CLOTHING_MAP[equipped.glasses] && !isSleep) {
    const item = CLOTHING_MAP[equipped.glasses];
    const [c1, c2] = item.colors;
    px(ctx, cx - 6, headY - 1, 4, 3, c1);
    px(ctx, cx + 2, headY - 1, 4, 3, c1);
    px(ctx, cx - 2, headY, 4, 1, c1);
    px(ctx, cx - 5, headY, 2, 1, c2);
    px(ctx, cx + 3, headY, 2, 1, c2);
  }

  // Hat (Top of Head)
  if (equipped.hat && CLOTHING_MAP[equipped.hat]) {
    const item = CLOTHING_MAP[equipped.hat];
    const [c1, c2, c3] = item.colors;
    if (item.styleTag === 'crown' || item.styleTag === 'halo') {
      px(ctx, cx - 4, headY - 8, 8, 2, c1);
      px(ctx, cx - 4, headY - 10, 2, 2, c1);
      px(ctx, cx - 1, headY - 10, 2, 2, c1);
      px(ctx, cx + 2, headY - 10, 2, 2, c1);
      px(ctx, cx - 1, headY - 8, 2, 1, c3);
    } else if (item.styleTag === 'wizard' || item.styleTag === 'santa') {
      outlinedRect(ctx, cx - 6, headY - 7, 12, 2, c2, '#2b1b38');
      outlinedRect(ctx, cx - 4, headY - 11, 8, 4, c1, '#2b1b38');
      outlinedRect(ctx, cx - 2, headY - 14, 4, 3, c1, '#2b1b38');
      px(ctx, cx, headY - 10, 2, 2, c3);
    } else if (item.styleTag === 'sprout') {
      px(ctx, cx, headY - 9, 1, 3, '#3c8f44');
      px(ctx, cx - 2, headY - 10, 2, 2, c1);
      px(ctx, cx + 1, headY - 10, 2, 2, c1);
    } else {
      outlinedRect(ctx, cx - 6, headY - 8, 12, 4, c1, '#2b1b38');
      px(ctx, cx - 4, headY - 9, 8, 2, c2);
      px(ctx, cx + 2, headY - 7, 2, 2, c3);
    }
  }

  ctx.restore();
}

/**
 * Generates crisp 24x24 pixel-art item icons for Foods, Fashion, Furniture, Toys, and HUD icons.
 */
export function getPixelIconDataUrl(kind: string, id: string): string {
  const key = `${kind}:${id}`;
  const existing = iconDataUrlCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 24;
  canvas.height = 24;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  if (kind === 'pet') {
    const petFrame = getPetSpriteFrame(id, 'adult', 'idle', 0, false);
    ctx.drawImage(petFrame, 0, 0, 36, 36, 0, 0, 24, 24);
  } else if (kind === 'food') {
    drawFoodIcon(ctx, id);
  } else if (kind === 'fashion') {
    drawFashionIcon(ctx, id);
  } else if (kind === 'furniture') {
    drawFurnitureIcon(ctx, id);
  } else if (kind === 'toy') {
    drawToyIcon(ctx, id);
  } else if (kind === 'ui') {
    drawUiIcon(ctx, id);
  }

  const url = canvas.toDataURL();
  iconDataUrlCache.set(key, url);
  return url;
}

function drawFoodIcon(ctx: CanvasRenderingContext2D, id: string) {
  const item = FOOD_MAP[id];
  const [c1, c2, c3] = item ? item.colors : ['#ff8866', '#ffffff', '#6ac46a'];
  const shape = item?.shape || 'bowl';
  const ol = '#2e1a3d';

  if (shape === 'bowl' || shape === 'soup') {
    outlinedRect(ctx, 4, 12, 16, 6, c3, ol);
    px(ctx, 5, 13, 14, 2, c2);
    outlinedRect(ctx, 6, 8, 12, 4, c1, ol);
    px(ctx, 8, 9, 3, 2, c2);
  } else if (shape === 'fish') {
    outlinedEllipse(ctx, 13, 12, 6, 4, c1, ol);
    outlinedRect(ctx, 4, 10, 4, 4, c1, ol);
    px(ctx, 16, 11, 2, 2, '#ffffff');
    px(ctx, 17, 11, 1, 1, ol);
    px(ctx, 11, 11, 2, 2, c2);
  } else if (shape === 'cake') {
    outlinedRect(ctx, 5, 10, 14, 9, c1, ol);
    px(ctx, 5, 14, 14, 2, c2);
    px(ctx, 6, 10, 12, 2, c3);
    outlinedRect(ctx, 10, 6, 4, 4, c2, ol);
  } else if (shape === 'drink') {
    outlinedRect(ctx, 7, 7, 10, 13, c1, ol);
    px(ctx, 8, 8, 8, 3, c2);
    px(ctx, 13, 3, 2, 5, c3);
  } else if (shape === 'icecream') {
    outlinedRect(ctx, 9, 13, 6, 7, c3, ol);
    outlinedEllipse(ctx, 12, 9, 5, 4, c1, ol);
    px(ctx, 9, 8, 3, 2, c2);
  } else if (shape === 'bento') {
    outlinedRect(ctx, 4, 7, 16, 11, '#4a3052', ol);
    px(ctx, 5, 8, 7, 9, c2);
    px(ctx, 13, 8, 6, 5, c1);
    px(ctx, 13, 14, 6, 3, c3);
  } else if (shape === 'meat') {
    outlinedRect(ctx, 5, 9, 14, 6, c1, ol);
    outlinedRect(ctx, 3, 10, 3, 4, c2, ol);
    outlinedRect(ctx, 18, 10, 3, 4, c2, ol);
    px(ctx, 8, 11, 6, 2, c3);
  } else {
    outlinedEllipse(ctx, 12, 12, 6, 5, c1, ol);
    px(ctx, 9, 10, 2, 2, c2);
    px(ctx, 13, 13, 2, 2, c3);
  }
}

function drawFashionIcon(ctx: CanvasRenderingContext2D, id: string) {
  const item = CLOTHING_MAP[id];
  const [c1, c2, c3] = item ? item.colors : ['#8e68c4', '#ffffff', '#ff9ec4'];
  const ol = '#2e1a3d';
  const cat = item?.category || 'clothes';

  if (cat === 'hat') {
    outlinedRect(ctx, 4, 13, 16, 4, c1, ol);
    outlinedRect(ctx, 7, 7, 10, 7, c1, ol);
    px(ctx, 8, 12, 8, 2, c2);
    px(ctx, 11, 9, 2, 2, c3);
  } else if (cat === 'glasses') {
    outlinedRect(ctx, 4, 9, 6, 5, c1, ol);
    outlinedRect(ctx, 14, 9, 6, 5, c1, ol);
    px(ctx, 10, 11, 4, 2, ol);
    px(ctx, 5, 10, 4, 3, c2);
    px(ctx, 15, 10, 4, 3, c2);
  } else if (cat === 'shoes') {
    outlinedRect(ctx, 4, 11, 7, 7, c1, ol);
    px(ctx, 4, 16, 7, 2, c2);
    outlinedRect(ctx, 13, 11, 7, 7, c1, ol);
    px(ctx, 13, 16, 7, 2, c2);
  } else if (cat === 'accessory') {
    outlinedEllipse(ctx, 12, 11, 6, 4, c1, ol);
    outlinedRect(ctx, 10, 15, 4, 4, c2, ol);
    px(ctx, 11, 10, 2, 2, c3);
  } else {
    // shirt / costume
    outlinedRect(ctx, 6, 7, 12, 12, c1, ol);
    outlinedRect(ctx, 3, 7, 4, 6, c1, ol);
    outlinedRect(ctx, 17, 7, 4, 6, c1, ol);
    px(ctx, 10, 7, 4, 2, c2);
    px(ctx, 10, 11, 4, 4, c3);
  }
}

function drawFurnitureIcon(ctx: CanvasRenderingContext2D, id: string) {
  const item = FURNITURE_MAP[id];
  const [c1, c2, c3] = item ? item.colors : ['#9472c9', '#bba2e8', '#ffd86b'];
  const ol = '#2e1a3d';
  const cat = item?.category || 'decor';
  const shape = item?.shape || '';

  if (shape === 'dog_house' || shape === 'carrot_house' || shape === 'burrow_house' || shape === 'igloo_bed') {
    outlinedRect(ctx, 4, 10, 16, 10, c1, ol);
    outlinedRect(ctx, 7, 5, 10, 5, c2, ol);
    outlinedRect(ctx, 9, 13, 6, 7, c3, ol);
  } else if (shape === 'hamster_wheel') {
    outlinedEllipse(ctx, 12, 11, 7, 7, c1, ol);
    outlinedEllipse(ctx, 12, 11, 4, 4, c2, ol);
    outlinedRect(ctx, 7, 18, 10, 2, c3, ol);
  } else if (shape === 'teepee') {
    outlinedRect(ctx, 5, 13, 14, 7, c1, ol);
    outlinedRect(ctx, 8, 6, 8, 7, c1, ol);
    px(ctx, 10, 14, 4, 6, c3);
  } else if (shape === 'jellyfish_lamp') {
    outlinedEllipse(ctx, 12, 9, 6, 5, c1, ol);
    px(ctx, 9, 14, 2, 6, c2);
    px(ctx, 13, 14, 2, 6, c3);
  } else if (shape === 'bamboo_clump') {
    outlinedRect(ctx, 6, 4, 4, 15, c1, ol);
    outlinedRect(ctx, 13, 6, 4, 13, c2, ol);
    px(ctx, 5, 16, 14, 4, c3);
  } else if (cat === 'bed' || cat === 'seating') {
    outlinedRect(ctx, 4, 8, 16, 6, c3, ol);
    outlinedRect(ctx, 3, 12, 18, 7, c1, ol);
    px(ctx, 5, 12, 14, 3, c2);
  } else if (cat === 'bowl') {
    outlinedRect(ctx, 5, 12, 14, 6, c1, ol);
    px(ctx, 7, 13, 10, 2, c2);
    px(ctx, 8, 10, 8, 2, c3);
  } else if (cat === 'plant') {
    outlinedRect(ctx, 8, 14, 8, 6, c3, ol);
    outlinedEllipse(ctx, 12, 9, 6, 5, c1, ol);
    px(ctx, 10, 7, 3, 3, c2);
  } else if (cat === 'lighting') {
    outlinedRect(ctx, 7, 6, 10, 7, c1, ol);
    px(ctx, 9, 8, 6, 3, c2);
    outlinedRect(ctx, 11, 13, 2, 6, c3, ol);
    outlinedRect(ctx, 8, 18, 8, 2, c3, ol);
  } else if (cat === 'rug') {
    outlinedEllipse(ctx, 12, 12, 9, 6, c1, ol);
    outlinedEllipse(ctx, 12, 12, 5, 3, c2, c3);
  } else if (cat === 'window' || cat === 'wall') {
    outlinedRect(ctx, 5, 5, 14, 14, c1, ol);
    px(ctx, 7, 7, 10, 10, c2);
    px(ctx, 11, 7, 2, 10, c1);
    px(ctx, 7, 11, 10, 2, c1);
    px(ctx, 13, 8, 3, 3, c3);
  } else {
    outlinedRect(ctx, 5, 6, 14, 13, c1, ol);
    px(ctx, 7, 8, 10, 5, c2);
    px(ctx, 9, 15, 6, 2, c3);
  }
}

function drawToyIcon(ctx: CanvasRenderingContext2D, id: string) {
  const item = TOY_MAP[id];
  const [c1, c2, c3] = item ? item.colors : ['#ff6699', '#ffc2d6', '#d6336c'];
  const ol = '#2e1a3d';
  outlinedEllipse(ctx, 12, 12, 7, 7, c1, ol);
  px(ctx, 8, 9, 6, 2, c2);
  px(ctx, 9, 13, 6, 2, c3);
  px(ctx, 10, 7, 3, 2, '#ffffff');
}

function drawUiIcon(ctx: CanvasRenderingContext2D, id: string) {
  const ol = '#2e1a3d';
  switch (id) {
    case 'coin':
      outlinedEllipse(ctx, 12, 12, 8, 8, '#ffd447', ol);
      outlinedEllipse(ctx, 12, 12, 5, 5, '#ffb71c', '#ffe88a');
      px(ctx, 11, 9, 2, 6, '#fff7c2');
      break;
    case 'heart':
      outlinedRect(ctx, 5, 7, 6, 6, '#ff5989', ol);
      outlinedRect(ctx, 13, 7, 6, 6, '#ff5989', ol);
      outlinedRect(ctx, 7, 10, 10, 7, '#ff5989', ol);
      px(ctx, 9, 17, 6, 2, '#ff5989');
      px(ctx, 11, 19, 2, 1, ol);
      px(ctx, 6, 8, 2, 2, '#ffc4d6');
      break;
    case 'gem':
      outlinedRect(ctx, 7, 5, 10, 5, '#54c8ff', ol);
      outlinedRect(ctx, 5, 9, 14, 5, '#3b9eff', ol);
      outlinedRect(ctx, 8, 14, 8, 4, '#2979e6', ol);
      px(ctx, 9, 6, 4, 3, '#c4f2ff');
      break;
    case 'quests':
      outlinedRect(ctx, 5, 5, 14, 16, '#fff8ed', ol);
      outlinedRect(ctx, 8, 3, 8, 4, '#b87644', ol);
      px(ctx, 8, 9, 8, 2, '#7d59a8');
      px(ctx, 8, 13, 8, 2, '#7d59a8');
      px(ctx, 8, 17, 5, 2, '#7d59a8');
      break;
    case 'trophy':
      outlinedRect(ctx, 6, 5, 12, 9, '#ffd84d', ol);
      px(ctx, 8, 6, 3, 5, '#fff6ad');
      outlinedRect(ctx, 10, 14, 4, 4, '#e6a825', ol);
      outlinedRect(ctx, 7, 18, 10, 3, '#8f5232', ol);
      break;
    case 'gift':
      outlinedRect(ctx, 5, 9, 14, 11, '#ff6388', ol);
      outlinedRect(ctx, 4, 6, 16, 4, '#ff85a3', ol);
      px(ctx, 10, 6, 4, 14, '#ffd84d');
      px(ctx, 5, 13, 14, 2, '#ffd84d');
      break;
    case 'feed':
      outlinedRect(ctx, 4, 12, 16, 7, '#5a8ce8', ol);
      px(ctx, 6, 9, 12, 4, '#d97b38');
      px(ctx, 8, 10, 4, 2, '#ffd080');
      break;
    case 'play':
      outlinedEllipse(ctx, 12, 12, 7, 7, '#ff4d80', ol);
      px(ctx, 8, 9, 8, 2, '#ff9ec2');
      px(ctx, 9, 14, 7, 2, '#b82855');
      break;
    case 'clean':
      outlinedRect(ctx, 6, 5, 7, 4, '#6eb8ff', ol);
      px(ctx, 11, 9, 2, 10, '#6eb8ff');
      px(ctx, 6, 11, 2, 2, '#a8e8ff');
      px(ctx, 9, 13, 2, 2, '#a8e8ff');
      px(ctx, 5, 16, 2, 2, '#a8e8ff');
      break;
    case 'fashion':
      outlinedRect(ctx, 6, 6, 12, 12, '#8a5ec4', ol);
      outlinedRect(ctx, 3, 6, 4, 5, '#8a5ec4', ol);
      outlinedRect(ctx, 17, 6, 4, 5, '#8a5ec4', ol);
      px(ctx, 10, 10, 4, 4, '#ffffff');
      break;
    case 'decorate':
      outlinedRect(ctx, 4, 10, 16, 8, '#eb4b66', ol);
      outlinedRect(ctx, 4, 6, 4, 6, '#ff788e', ol);
      outlinedRect(ctx, 16, 6, 4, 6, '#ff788e', ol);
      px(ctx, 7, 18, 2, 3, '#8f5232');
      px(ctx, 15, 18, 2, 3, '#8f5232');
      break;
    case 'bag':
      outlinedRect(ctx, 6, 6, 12, 14, '#5287db', ol);
      outlinedRect(ctx, 8, 12, 8, 6, '#3968b8', ol);
      px(ctx, 9, 4, 6, 2, '#3968b8');
      px(ctx, 11, 11, 2, 2, '#ffd84d');
      break;
    case 'shop':
      outlinedRect(ctx, 5, 10, 14, 10, '#fff4e6', ol);
      outlinedRect(ctx, 4, 5, 16, 5, '#ff6388', ol);
      px(ctx, 8, 5, 3, 5, '#ffffff');
      px(ctx, 14, 5, 3, 5, '#ffffff');
      outlinedRect(ctx, 9, 13, 6, 7, '#a8663d', ol);
      break;
    case 'more':
      outlinedRect(ctx, 5, 5, 6, 6, '#5bb5f2', ol);
      outlinedRect(ctx, 13, 5, 6, 6, '#ff75a0', ol);
      outlinedRect(ctx, 5, 13, 6, 6, '#ffd44d', ol);
      outlinedRect(ctx, 13, 13, 6, 6, '#7be072', ol);
      break;
    case 'paw':
      outlinedEllipse(ctx, 12, 15, 4, 3, '#ffffff', ol);
      outlinedEllipse(ctx, 7, 10, 2, 2, '#ffffff', ol);
      outlinedEllipse(ctx, 11, 8, 2, 2, '#ffffff', ol);
      outlinedEllipse(ctx, 15, 10, 2, 2, '#ffffff', ol);
      break;
    case 'sun':
      outlinedEllipse(ctx, 12, 12, 5, 5, '#ffe052', ol);
      px(ctx, 11, 3, 2, 3, '#ffd038');
      px(ctx, 11, 18, 2, 3, '#ffd038');
      px(ctx, 3, 11, 3, 2, '#ffd038');
      px(ctx, 18, 11, 3, 2, '#ffd038');
      break;
    case 'moon':
      outlinedEllipse(ctx, 12, 12, 6, 6, '#ffe878', ol);
      px(ctx, 12, 7, 5, 6, '#261e4a');
      break;
    case 'settings':
      outlinedEllipse(ctx, 12, 12, 6, 6, '#cfd8eb', ol);
      outlinedEllipse(ctx, 12, 12, 2, 2, '#4e3470', ol);
      px(ctx, 11, 3, 2, 3, '#cfd8eb');
      px(ctx, 11, 18, 2, 3, '#cfd8eb');
      px(ctx, 3, 11, 3, 2, '#cfd8eb');
      px(ctx, 18, 11, 3, 2, '#cfd8eb');
      break;
    case 'arcade':
      outlinedRect(ctx, 6, 4, 12, 16, '#6947ab', ol);
      px(ctx, 8, 6, 8, 6, '#62e0ff');
      px(ctx, 8, 14, 2, 2, '#ff5989');
      px(ctx, 14, 14, 2, 2, '#ffd84d');
      break;
    case 'sleep':
      outlinedRect(ctx, 4, 10, 16, 8, '#a6c8ff', ol);
      outlinedRect(ctx, 5, 7, 7, 5, '#ffffff', ol);
      px(ctx, 14, 4, 3, 2, '#ffe878');
      px(ctx, 16, 6, 3, 2, '#ffe878');
      break;
    case 'camera':
      outlinedRect(ctx, 4, 8, 16, 11, '#7d63ad', ol);
      outlinedRect(ctx, 8, 5, 8, 4, '#9a80cc', ol);
      outlinedEllipse(ctx, 12, 13, 4, 4, '#5ec8ff', ol);
      px(ctx, 11, 12, 2, 2, '#ffffff');
      px(ctx, 16, 10, 2, 2, '#ffd84d');
      break;
    case 'lock':
      outlinedRect(ctx, 8, 5, 8, 6, '#b8a5d6', ol);
      px(ctx, 10, 7, 4, 4, '#6e5885');
      outlinedRect(ctx, 6, 10, 12, 10, '#8f75b8', ol);
      px(ctx, 11, 13, 2, 4, '#ffd84d');
      break;
    case 'star':
      outlinedRect(ctx, 10, 4, 4, 16, '#ffd84d', ol);
      outlinedRect(ctx, 4, 10, 16, 4, '#ffd84d', ol);
      outlinedRect(ctx, 7, 7, 10, 10, '#ffe878', ol);
      break;
    case 'growth':
      outlinedRect(ctx, 11, 12, 2, 8, '#53b856', ol);
      outlinedEllipse(ctx, 8, 10, 4, 3, '#7be072', ol);
      outlinedEllipse(ctx, 16, 9, 4, 3, '#7be072', ol);
      outlinedEllipse(ctx, 12, 6, 3, 3, '#ffd84d', ol);
      break;
    case 'save':
      outlinedRect(ctx, 5, 4, 14, 16, '#5698e6', ol);
      outlinedRect(ctx, 8, 4, 8, 6, '#f4f8ff', ol);
      outlinedRect(ctx, 7, 13, 10, 6, '#ffe88a', ol);
      break;
    default:
      outlinedEllipse(ctx, 12, 12, 6, 6, '#ffd84d', ol);
  }
}
