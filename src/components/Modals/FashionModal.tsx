import React, { useEffect, useRef, useState } from 'react';
import { CLOTHING_ITEMS } from '../../data/fashion';
import { drawEquippedFashionOverlay, getPetSpriteFrame } from '../../engine/pixelSprites';
import { t } from '../../i18n/translations';
import { ClothingCategory, EquippedFashion, Language, OwnedPet } from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import { EmptyState, PixelButton, PixelTabs, RarityStars } from '../ui/PixelUI';
import { ModalShell } from './ModalShell';

interface FashionModalProps {
  language: Language;
  pet: OwnedPet;
  fashionInventory: string[];
  onToggleEquip: (itemId: string) => void;
  onRestoreEquipped: (equipped: EquippedFashion) => void;
  onOpenShop: () => void;
  onClose: () => void;
}

const CATS: { id: ClothingCategory; zh: string; en: string }[] = [
  { id: 'hat', zh: '帽子', en: 'Hats' },
  { id: 'clothes', zh: '衣服', en: 'Clothes' },
  { id: 'glasses', zh: '眼镜', en: 'Glasses' },
  { id: 'accessory', zh: '饰品', en: 'Accessories' },
  { id: 'shoes', zh: '鞋子', en: 'Shoes' },
  { id: 'costume', zh: '套装', en: 'Costumes' }
];

export const FashionModal: React.FC<FashionModalProps> = ({
  language,
  pet,
  fashionInventory,
  onToggleEquip,
  onRestoreEquipped,
  onOpenShop,
  onClose
}) => {
  const txt = t(language);
  const [tab, setTab] = useState<ClothingCategory>('hat');
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const initialEquippedRef = useRef<EquippedFashion>({ ...pet.equipped });

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const sec = (now - start) / 1000;
      const frame = Math.floor(sec * 3.5) % 4;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#dec7f5';
      ctx.fillRect(16, 110, 112, 22);

      const spr = getPetSpriteFrame(pet.speciesId, pet.stage, 'happy', frame, false);
      const scale = 3.2;
      const size = 36 * scale;
      const dx = (canvas.width - size) / 2;
      const dy = (canvas.height - size) / 2 - 4;
      ctx.drawImage(spr, dx, dy, size, size);
      drawEquippedFashionOverlay(
        ctx,
        pet.equipped,
        dx,
        dy,
        scale,
        frame % 2 === 1 ? -2 : 0,
        false
      );
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [pet]);

  const ownedInCat = CLOTHING_ITEMS.filter(
    (c) => c.category === tab && fashionInventory.includes(c.id)
  );

  const handleRevert = () => {
    const initial = initialEquippedRef.current;
    const changed = JSON.stringify(initial) !== JSON.stringify(pet.equipped);
    if (changed) {
      onRestoreEquipped({ ...initial });
    } else {
      onRestoreEquipped({});
    }
  };

  return (
    <ModalShell
      title={`${txt.fashion} · ${pet.nickname}`}
      icon="fashion"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerRight={
        <PixelButton variant="gold" size="xs" onClick={onOpenShop}>
          {txt.shop}
        </PixelButton>
      }
    >
      <div className="flex flex-col md:flex-row gap-4">
        {/* Live Dress-Up Preview + Revert / Confirm */}
        <div className="pixel-card p-3 flex flex-col items-center gap-2.5 md:w-56 shrink-0 bg-[#fff7ff]">
          <canvas
            ref={previewCanvasRef}
            width={144}
            height={144}
            className="pixelated w-36 h-36 bg-[#f2e8ff] border-2 border-[#3a2449] rounded-lg"
          />
          <div className="text-sm font-bold text-[#352047]">{pet.nickname}</div>
          <div className="grid grid-cols-2 gap-2 w-full">
            <PixelButton
              variant="cream"
              size="sm"
              onClick={handleRevert}
              data-testid="fashion-revert"
            >
              {txt.revert}
            </PixelButton>
            <PixelButton
              variant="green"
              size="sm"
              onClick={onClose}
              data-testid="fashion-confirm"
            >
              {txt.confirm}
            </PixelButton>
          </div>
          <button
            type="button"
            onClick={() => onRestoreEquipped({})}
            className="text-[11px] font-bold text-[#6e5885] hover:text-[#352047] underline cursor-pointer"
          >
            {language === 'zh' ? '全部脱下' : 'Clear Outfit'}
          </button>
        </div>

        {/* Wardrobe Tabs & Grid */}
        <div className="flex-1 min-w-0">
          <PixelTabs
            tabs={CATS.map((c) => ({ id: c.id, label: c[language] }))}
            activeId={tab}
            onChange={setTab}
            className="mb-3"
          />

          {ownedInCat.length === 0 ? (
            <EmptyState
              icon="fashion"
              message={
                language === 'zh'
                  ? '这个分类还没有服装，去商店挑几件吧！'
                  : 'No owned items in this category yet.'
              }
              ctaLabel={txt.shop}
              onCta={onOpenShop}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ownedInCat.map((item) => {
                const equipped = pet.equipped[item.category] === item.id;
                return (
                  <div
                    key={item.id}
                    className={`pixel-card p-2.5 flex flex-col justify-between gap-2 ${
                      equipped ? 'ring-2 ring-[#ff6b9e] bg-[#fff0f6]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded bg-[#f3ebff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                        <PixelSprite kind="fashion" id={item.id} size={30} alt={item.name[language]} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#352047] truncate">
                          {item.name[language]}
                        </div>
                        <RarityStars rarity={item.rarity} />
                      </div>
                    </div>
                    <PixelButton
                      variant={equipped ? 'purple' : 'green'}
                      size="xs"
                      onClick={() => onToggleEquip(item.id)}
                      className="w-full"
                    >
                      {equipped ? txt.unequip : txt.equip}
                    </PixelButton>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
