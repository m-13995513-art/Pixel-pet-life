import React, { useState } from 'react';
import { FOOD_ITEMS } from '../../data/foods';
import { TOY_ITEMS } from '../../data/furniture';
import { isFavoriteFood, isFavoriteToy } from '../../engine/petSimulation';
import { t } from '../../i18n/translations';
import { FoodCategory, Language, OwnedPet } from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import { ModalShell } from './ModalShell';

interface FeedModalProps {
  language: Language;
  pet: OwnedPet;
  foodInventory: Record<string, number>;
  onFeed: (foodId: string) => void;
  onDrinkWater: () => void;
  onOpenShop: () => void;
  onClose: () => void;
}

export const FeedModal: React.FC<FeedModalProps> = ({
  language,
  pet,
  foodInventory,
  onFeed,
  onDrinkWater,
  onOpenShop,
  onClose
}) => {
  const txt = t(language);
  const [cat, setCat] = useState<FoodCategory | 'all'>('all');

  const ownedFoods = FOOD_ITEMS.filter((f) => (foodInventory[f.id] || 0) > 0 && (cat === 'all' || f.category === cat));

  const cats: { id: FoodCategory | 'all'; zh: string; en: string }[] = [
    { id: 'all', zh: '全部', en: 'All' },
    { id: 'meal', zh: '正餐', en: 'Meals' },
    { id: 'snack', zh: '甜点', en: 'Snacks' },
    { id: 'drink', zh: '饮品', en: 'Drinks' },
    { id: 'healthy', zh: '蔬果', en: 'Healthy' },
    { id: 'gourmet', zh: '豪华', en: 'Gourmet' },
    { id: 'special', zh: '限定', en: 'Special' }
  ];

  return (
    <ModalShell
      title={`${txt.feed} · ${pet.nickname}`}
      icon="feed"
      onClose={onClose}
      headerRight={
        <button
          type="button"
          onClick={onDrinkWater}
          className="pixel-btn pixel-btn-cream px-2.5 py-1 text-xs font-bold"
        >
          {language === 'zh' ? '喝清水 +12' : 'Fresh Water'}
        </button>
      }
    >
      <div className="flex flex-wrap gap-1.5 mb-3">
        {cats.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`px-2.5 py-1 rounded-md border-2 border-[#3a2449] text-xs font-bold whitespace-nowrap ${
              cat === c.id ? 'bg-[#ffd84d] text-[#352047]' : 'bg-white text-[#5c4478]'
            }`}
          >
            {c[language]}
          </button>
        ))}
      </div>

      {ownedFoods.length === 0 ? (
        <div className="pixel-card p-6 text-center space-y-3">
          <p className="text-sm font-bold text-[#6e5885]">
            {language === 'zh' ? '这一类食物库存空空如也啦，去商店采购一些吧！' : 'No food in this category! Visit the Shop to stock up.'}
          </p>
          <button
            type="button"
            onClick={onOpenShop}
            className="pixel-btn pixel-btn-gold px-4 py-2 text-sm font-bold"
          >
            {txt.shop}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {ownedFoods.map((item) => {
            const count = foodInventory[item.id] || 0;
            const fav = isFavoriteFood(pet.speciesId, item.id);
            return (
              <div key={item.id} className="pixel-card p-2.5 flex items-center gap-2.5">
                <div className="w-12 h-12 rounded-md bg-[#f3ebff] border-2 border-[#3a2449] flex items-center justify-center shrink-0 relative">
                  <PixelSprite kind="food" id={item.id} size={36} alt={item.name[language]} />
                  <span className="absolute -bottom-1.5 -right-1.5 px-1.5 rounded bg-[#3a2449] text-white text-[10px] font-bold tabular-nums">
                    ×{count}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-[#352047] truncate">
                      {item.name[language]}
                    </span>
                    {fav && (
                      <span className="text-[10px] font-bold text-[#e63973] shrink-0">★</span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#6e5885] tabular-nums">
                    +{item.effects.hunger} {txt.hunger} · +{item.effects.happiness} {txt.happiness}
                  </div>
                  <button
                    type="button"
                    onClick={() => onFeed(item.id)}
                    className="pixel-btn pixel-btn-green mt-1.5 w-full py-1 text-xs font-bold"
                  >
                    {txt.feed}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ModalShell>
  );
};

interface PlayModalProps {
  language: Language;
  pet: OwnedPet;
  toyInventory: string[];
  onPlayToy: (toyId: string) => void;
  onOpenArcade: () => void;
  onOpenShop: () => void;
  onClose: () => void;
}

export const PlayModal: React.FC<PlayModalProps> = ({
  language,
  pet,
  toyInventory,
  onPlayToy,
  onOpenArcade,
  onOpenShop,
  onClose
}) => {
  const txt = t(language);
  const ownedToys = TOY_ITEMS.filter((toy) => toyInventory.includes(toy.id));

  return (
    <ModalShell
      title={`${txt.play} · ${pet.nickname}`}
      icon="play"
      onClose={onClose}
      headerRight={
        <button
          type="button"
          onClick={onOpenArcade}
          className="pixel-btn pixel-btn-gold px-3 py-1 text-xs font-bold"
        >
          {txt.minigames}
        </button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {ownedToys.map((toy) => {
          const fav = isFavoriteToy(pet.speciesId, toy.id);
          return (
            <div key={toy.id} className="pixel-card p-3 flex flex-col justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-12 h-12 rounded-md bg-[#fff0f6] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                  <PixelSprite kind="toy" id={toy.id} size={36} alt={toy.name[language]} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#352047] truncate">
                    {toy.name[language]} {fav ? '★' : ''}
                  </div>
                  <div className="text-[11px] text-[#6e5885] tabular-nums">
                    +{toy.happinessGain} {txt.happiness} · +{toy.expGain} EXP
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-[#5c4478] leading-snug">{toy.description[language]}</p>
              <button
                type="button"
                onClick={() => onPlayToy(toy.id)}
                className="pixel-btn pixel-btn-gold w-full py-1.5 text-xs font-bold"
              >
                {txt.play}
              </button>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onOpenShop}
          className="pixel-btn pixel-btn-cream px-3 py-1.5 text-xs font-bold"
        >
          {language === 'zh' ? '去商店买更多玩具' : 'Buy More Toys in Shop'}
        </button>
      </div>
    </ModalShell>
  );
};

interface CleanModalProps {
  language: Language;
  pet: OwnedPet;
  onBath: () => void;
  onBrush: () => void;
  onRest: () => void;
  onClose: () => void;
}

export const CleanModal: React.FC<CleanModalProps> = ({
  language,
  pet,
  onBath,
  onBrush,
  onRest,
  onClose
}) => {
  const txt = t(language);
  const actions = [
    {
      id: 'bath',
      title: language === 'zh' ? '泡泡温水浴' : 'Bubble Bath',
      desc:
        language === 'zh'
          ? '洗出满满绵密泡沫，清洁度+38、健康+8、心情+10！'
          : 'Warm soapy bubbles! Cleanliness +38, Health +8, Joy +10.',
      icon: 'clean',
      onClick: () => {
        onBath();
        onClose();
      }
    },
    {
      id: 'brush',
      title: language === 'zh' ? '温柔梳毛护理' : 'Gentle Brushing',
      desc:
        language === 'zh'
          ? '把毛发梳理得蓬松柔顺，清洁度+18、亲密度+8！'
          : 'Fluffy coat grooming! Cleanliness +18, Friendship +8.',
      icon: 'paw',
      onClick: () => {
        onBrush();
        onClose();
      }
    },
    {
      id: 'rest',
      title: language === 'zh' ? '盖好小被子休息' : 'Cozy Naptime',
      desc:
        language === 'zh'
          ? '让小伙伴在软床上甜甜睡一觉，精力+36、健康+10！'
          : 'Tuck your friend into bed! Energy +36, Health +10.',
      icon: 'moon',
      onClick: () => {
        onRest();
        onClose();
      }
    }
  ];

  return (
    <ModalShell title={`${txt.clean} & ${txt.energy} · ${pet.nickname}`} icon="clean" onClose={onClose} maxWidthClass="max-w-xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions.map((act) => (
          <div key={act.id} className="pixel-card p-3 flex flex-col items-center text-center gap-2">
            <div className="w-14 h-14 rounded-lg bg-[#eef8ff] border-2 border-[#3a2449] flex items-center justify-center">
              <PixelSprite kind="ui" id={act.icon} size={38} alt={act.title} />
            </div>
            <div className="text-sm font-bold text-[#352047]">{act.title}</div>
            <p className="text-xs text-[#6e5885] flex-1">{act.desc}</p>
            <button
              type="button"
              onClick={act.onClick}
              className="pixel-btn pixel-btn-green w-full py-2 text-xs font-bold"
            >
              {act.title}
            </button>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};
