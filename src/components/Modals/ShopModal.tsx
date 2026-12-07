import React, { useEffect, useMemo, useState } from 'react';
import { CLOTHING_ITEMS } from '../../data/fashion';
import { FOOD_ITEMS } from '../../data/foods';
import { FURNITURE_ITEMS, ROOM_THEMES, TOY_ITEMS } from '../../data/furniture';
import { t } from '../../i18n/translations';
import { Language } from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import { CurrencyCounter, EmptyState, PixelButton, PixelTabs } from '../ui/PixelUI';
import { ModalShell } from './ModalShell';

type ShopTab = 'recommended' | 'new' | 'food' | 'toys' | 'furniture' | 'fashion' | 'themes';

interface ShopModalProps {
  language: Language;
  coins: number;
  fashionInventory: string[];
  toyInventory: string[];
  ownedThemes: string[];
  onBuyFood: (id: string) => void;
  onBuyFurniture: (id: string) => void;
  onBuyFashion: (id: string) => void;
  onBuyToy: (id: string) => void;
  onBuyTheme: (id: string) => void;
  onClose: () => void;
}

interface ShopRow {
  kind: 'food' | 'furniture' | 'fashion' | 'toy' | 'theme';
  id: string;
  name: string;
  desc: string;
  price: number;
  ownedSingle: boolean;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  language,
  coins,
  fashionInventory,
  toyInventory,
  ownedThemes,
  onBuyFood,
  onBuyFurniture,
  onBuyFashion,
  onBuyToy,
  onBuyTheme,
  onClose
}) => {
  const txt = t(language);
  const [tab, setTab] = useState<ShopTab>('food');
  const [query, setQuery] = useState('');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const tabs: { id: ShopTab; label: string }[] = [
    { id: 'food', label: txt.shopTabs.food },
    { id: 'toys', label: txt.shopTabs.toys },
    { id: 'furniture', label: txt.shopTabs.furniture },
    { id: 'fashion', label: txt.shopTabs.fashion },
    { id: 'themes', label: txt.shopTabs.themes },
    { id: 'recommended', label: txt.shopTabs.recommended },
    { id: 'new', label: txt.shopTabs.new }
  ];

  const items = useMemo<ShopRow[]>(() => {
    const q = query.trim().toLowerCase();
    const match = (s: string) => !q || s.toLowerCase().includes(q);
    let rows: ShopRow[] = [];

    if (tab === 'recommended') {
      rows = [
        ...FOOD_ITEMS.slice(0, 6).map((f) => ({
          kind: 'food' as const,
          id: f.id,
          name: f.name[language],
          desc: f.description[language],
          price: f.price,
          ownedSingle: false
        })),
        ...FURNITURE_ITEMS.slice(0, 6).map((f) => ({
          kind: 'furniture' as const,
          id: f.id,
          name: f.name[language],
          desc: f.description[language],
          price: f.price,
          ownedSingle: false
        })),
        ...CLOTHING_ITEMS.slice(0, 6).map((c) => ({
          kind: 'fashion' as const,
          id: c.id,
          name: c.name[language],
          desc: c.description[language],
          price: c.price,
          ownedSingle: fashionInventory.includes(c.id)
        }))
      ];
    } else if (tab === 'new') {
      rows = [
        ...FOOD_ITEMS.slice(-6).map((f) => ({
          kind: 'food' as const,
          id: f.id,
          name: f.name[language],
          desc: f.description[language],
          price: f.price,
          ownedSingle: false
        })),
        ...FURNITURE_ITEMS.slice(-8).map((f) => ({
          kind: 'furniture' as const,
          id: f.id,
          name: f.name[language],
          desc: f.description[language],
          price: f.price,
          ownedSingle: false
        })),
        ...CLOTHING_ITEMS.slice(-6).map((c) => ({
          kind: 'fashion' as const,
          id: c.id,
          name: c.name[language],
          desc: c.description[language],
          price: c.price,
          ownedSingle: fashionInventory.includes(c.id)
        }))
      ];
    } else if (tab === 'furniture') {
      rows = FURNITURE_ITEMS.map((f) => ({
        kind: 'furniture' as const,
        id: f.id,
        name: f.name[language],
        desc: f.description[language],
        price: f.price,
        ownedSingle: false
      }));
    } else if (tab === 'food') {
      rows = FOOD_ITEMS.map((f) => ({
        kind: 'food' as const,
        id: f.id,
        name: f.name[language],
        desc: f.description[language],
        price: f.price,
        ownedSingle: false
      }));
    } else if (tab === 'fashion') {
      rows = CLOTHING_ITEMS.map((c) => ({
        kind: 'fashion' as const,
        id: c.id,
        name: c.name[language],
        desc: c.description[language],
        price: c.price,
        ownedSingle: fashionInventory.includes(c.id)
      }));
    } else if (tab === 'toys') {
      rows = TOY_ITEMS.map((toy) => ({
        kind: 'toy' as const,
        id: toy.id,
        name: toy.name[language],
        desc: toy.description[language],
        price: toy.price,
        ownedSingle: toyInventory.includes(toy.id)
      }));
    } else if (tab === 'themes') {
      rows = ROOM_THEMES.map((th) => ({
        kind: 'theme' as const,
        id: th.id,
        name: th.name[language],
        desc: th.description[language],
        price: th.price,
        ownedSingle: ownedThemes.includes(th.id)
      }));
    }

    return rows.filter((r) => match(r.name) || match(r.desc));
  }, [tab, query, language, fashionInventory, toyInventory, ownedThemes]);

  useEffect(() => {
    if (items.length === 0) {
      setSelectedKey(null);
      return;
    }
    const stillExists = selectedKey && items.some((it) => `${it.kind}_${it.id}` === selectedKey);
    if (!stillExists) {
      setSelectedKey(`${items[0].kind}_${items[0].id}`);
    }
  }, [items, selectedKey]);

  const selectedItem = items.find((it) => `${it.kind}_${it.id}` === selectedKey) || items[0] || null;

  const handleBuy = (row: ShopRow) => {
    if (row.kind === 'food') onBuyFood(row.id);
    else if (row.kind === 'furniture') onBuyFurniture(row.id);
    else if (row.kind === 'fashion') onBuyFashion(row.id);
    else if (row.kind === 'toy') onBuyToy(row.id);
    else if (row.kind === 'theme') onBuyTheme(row.id);
  };

  return (
    <ModalShell
      title={txt.shop}
      icon="shop"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerRight={<CurrencyCounter kind="coin" value={coins} />}
    >
      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <PixelTabs tabs={tabs} activeId={tab} onChange={setTab} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={language === 'zh' ? '搜索商品...' : 'Search shop...'}
          className="px-2.5 py-1.5 rounded-md border-2 border-[#3a2449] bg-white text-xs font-bold text-[#352047] sm:w-44"
        />
      </div>

      {/* Product Grid */}
      {items.length === 0 ? (
        <EmptyState
          icon="shop"
          message={language === 'zh' ? '没有找到匹配的商店物品。' : 'No matching shop items found.'}
          ctaLabel={language === 'zh' ? '清空搜索' : 'Clear Search'}
          onCta={() => setQuery('')}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-[44vh] overflow-y-auto pixel-scroll pr-1">
          {items.map((row) => {
            const key = `${row.kind}_${row.id}`;
            const selected = selectedItem && `${selectedItem.kind}_${selectedItem.id}` === key;
            const canAfford = coins >= row.price;
            const themeObj = row.kind === 'theme' ? ROOM_THEMES.find((x) => x.id === row.id) : null;

            return (
              <div
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`pixel-card p-2 flex flex-col justify-between gap-1.5 cursor-pointer transition ${
                  selected ? 'ring-3 ring-[#ffd44d] bg-[#fff5db]' : 'hover:bg-[#fff9f0]'
                }`}
              >
                <div className="flex flex-col items-center text-center gap-1">
                  {themeObj ? (
                    <div className="w-14 h-11 rounded-md border-2 border-[#3a2449] flex overflow-hidden">
                      <div className="flex-1" style={{ backgroundColor: themeObj.wallTop }} />
                      <div className="flex-1" style={{ backgroundColor: themeObj.wallBottom }} />
                      <div className="flex-1" style={{ backgroundColor: themeObj.floorA }} />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-md bg-[#f3ebff] border-2 border-[#3a2449] flex items-center justify-center">
                      <PixelSprite
                        kind={row.kind === 'theme' ? 'furniture' : row.kind}
                        id={row.id}
                        size={32}
                        alt={row.name}
                      />
                    </div>
                  )}
                  <div className="text-[11px] font-bold text-[#352047] line-clamp-1">{row.name}</div>
                </div>

                <button
                  type="button"
                  disabled={row.ownedSingle || !canAfford}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedKey(key);
                    handleBuy(row);
                  }}
                  className={`pixel-btn w-full py-1 text-[11px] font-bold flex items-center justify-center gap-1 ${
                    row.ownedSingle
                      ? 'bg-[#e3d8f5] text-[#6e5885]'
                      : canAfford
                      ? 'pixel-btn-gold'
                      : 'bg-[#e3d8f5] text-[#9b89b8]'
                  }`}
                >
                  {row.ownedSingle ? (
                    txt.owned
                  ) : (
                    <>
                      <PixelSprite kind="ui" id="coin" size={13} alt="Coin" />
                      <span className="tabular-nums">{row.price}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Selected Item Preview & Buy Footer matching Reference */}
      {selectedItem && (
        <div
          data-testid="shop-selected-bar"
          className="mt-3 pixel-card p-2.5 sm:p-3 bg-[#fff9ff] flex flex-col sm:flex-row items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2.5 min-w-0 w-full sm:w-auto">
            <div className="w-11 h-11 rounded-lg bg-[#f3ebff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
              <PixelSprite
                kind={selectedItem.kind === 'theme' ? 'furniture' : selectedItem.kind}
                id={selectedItem.id}
                size={32}
                alt={selectedItem.name}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-bold text-[#352047] truncate">
                {selectedItem.name}
              </div>
              <div className="text-[11px] text-[#6e5885] line-clamp-2">{selectedItem.desc}</div>
            </div>
          </div>

          <PixelButton
            variant={selectedItem.ownedSingle || coins < selectedItem.price ? 'cream' : 'gold'}
            size="md"
            disabled={selectedItem.ownedSingle || coins < selectedItem.price}
            onClick={() => handleBuy(selectedItem)}
            data-testid="shop-buy-selected"
            className="w-full sm:w-auto shrink-0"
          >
            {selectedItem.ownedSingle ? (
              <span>{txt.owned}</span>
            ) : (
              <>
                <PixelSprite kind="ui" id="coin" size={15} alt="Coin" />
                <span>
                  {txt.buy} ({selectedItem.price})
                </span>
              </>
            )}
          </PixelButton>
        </div>
      )}
    </ModalShell>
  );
};
