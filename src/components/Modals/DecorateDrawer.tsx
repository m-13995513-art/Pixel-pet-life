import React, { useState } from 'react';
import { X, RotateCw, Trash2, Sparkles, RotateCcw } from 'lucide-react';
import { FURNITURE_ITEMS, FURNITURE_MAP, ROOM_THEMES } from '../../data/furniture';
import { t } from '../../i18n/translations';
import {
  Language,
  PetRoomState,
  PlacedFurniture,
  RoomLightingPreset
} from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import { PixelButton } from '../ui/PixelUI';

type DecorTab = 'furniture' | 'wallpaper' | 'floor' | 'decor' | 'lighting';

interface DecorateDrawerProps {
  language: Language;
  roomState: PetRoomState;
  furnitureInventory: Record<string, number>;
  ownedThemes: string[];
  selectedPlacementId: string | null;
  selectedPlacedItem: PlacedFurniture | null;
  onSelectPlacementId: (itemId: string | null) => void;
  onApplyWallpaperTheme: (themeId: string) => void;
  onApplyFloorTheme: (themeId: string) => void;
  onApplyFullTheme: (themeId: string) => void;
  onChangeLighting: (preset: RoomLightingPreset) => void;
  onApplySavedLayout: (index: number) => void;
  onRestoreSignatureRoom: () => void;
  onRotateSelected: () => void;
  onRemoveSelected: () => void;
  onSaveLayout: () => void;
  onCancelLayout: () => void;
}

const DECOR_CATS = new Set(['plant', 'wall', 'window', 'lighting', 'rug', 'decor']);

export const DecorateDrawer: React.FC<DecorateDrawerProps> = ({
  language,
  roomState,
  furnitureInventory,
  ownedThemes,
  selectedPlacementId,
  selectedPlacedItem,
  onSelectPlacementId,
  onApplyWallpaperTheme,
  onApplyFloorTheme,
  onApplyFullTheme,
  onChangeLighting,
  onApplySavedLayout,
  onRestoreSignatureRoom,
  onRotateSelected,
  onRemoveSelected,
  onSaveLayout,
  onCancelLayout
}) => {
  const txt = t(language);
  const [tab, setTab] = useState<DecorTab>('furniture');

  const ownedFurn = FURNITURE_ITEMS.filter((f) => {
    if ((furnitureInventory[f.id] || 0) <= 0) return false;
    if (tab === 'decor') return DECOR_CATS.has(f.category);
    if (tab === 'furniture') return !DECOR_CATS.has(f.category);
    return true;
  });

  const selectedPlacedDef = selectedPlacedItem ? FURNITURE_MAP[selectedPlacedItem.itemId] : null;
  const ownedThemeList = ROOM_THEMES.filter((th) => ownedThemes.includes(th.id));
  const activeWallpaperId = roomState.wallpaperThemeId || roomState.themeId;
  const activeFloorId = roomState.floorThemeId || roomState.themeId;

  const tabs: { id: DecorTab; zh: string; en: string }[] = [
    { id: 'furniture', zh: '家具', en: 'Furniture' },
    { id: 'decor', zh: '装饰', en: 'Decor' },
    { id: 'wallpaper', zh: '壁纸', en: 'Wall' },
    { id: 'floor', zh: '地板', en: 'Floor' },
    { id: 'lighting', zh: '灯光与主题', en: 'Light/Theme' }
  ];

  const lightingOptions: RoomLightingPreset[] = ['auto', 'warm', 'bright', 'dreamy'];

  return (
    <div
      data-testid="decorate-drawer"
      className="pointer-events-auto pixel-panel mx-auto w-full max-w-4xl overflow-hidden safe-pad-bottom"
    >
      {/* Header matching reference "房间装修" + active pet room name */}
      <div className="bg-[#7d59a8] border-b-[3px] border-[#3a2449] px-3 py-1.5 flex flex-wrap items-center justify-between gap-1.5 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <PixelSprite kind="ui" id="decorate" size={20} alt={txt.roomDecor} />
          <h2 className="text-sm font-bold shrink-0">{txt.roomDecor}</h2>
          <span
            data-testid="decor-room-name"
            className="hidden sm:inline-block text-[11px] font-bold bg-[#5c3d85] border border-[#3a2449] rounded px-2 py-0.5 text-[#ffe46b] truncate max-w-[220px]"
          >
            🏠 {roomState.roomName[language]}
          </span>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              data-decor-tab={tb.id}
              onClick={() => setTab(tb.id)}
              className={`px-2 py-0.5 rounded text-xs font-bold border border-[#3a2449] cursor-pointer ${
                tab === tb.id ? 'bg-[#ffd84d] text-[#352047]' : 'bg-[#5c3d85] text-white'
              }`}
            >
              {tb[language]}
            </button>
          ))}
          <button
            type="button"
            onClick={onCancelLayout}
            aria-label={txt.close}
            className="p-1 rounded hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-2.5 flex flex-col sm:flex-row items-stretch gap-2.5">
        {/* Scrollable item picker */}
        <div className="flex-1 flex gap-2 overflow-x-auto pixel-scroll pb-1 items-center">
          {(tab === 'furniture' || tab === 'decor') &&
            (ownedFurn.length === 0 ? (
              <div className="text-xs font-bold text-[#6e5885] py-3 px-2">
                {language === 'zh'
                  ? '该分类暂无库存，可点击房间内物品收回或去商店购买！'
                  : 'No spare items here. Click room items to store or visit the Shop!'}
              </div>
            ) : (
              ownedFurn.map((item) => {
                const qty = furnitureInventory[item.id] || 0;
                const active = selectedPlacementId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectPlacementId(active ? null : item.id)}
                    className={`pixel-card p-1.5 w-20 shrink-0 flex flex-col items-center gap-1 cursor-pointer ${
                      active ? 'ring-3 ring-[#ffd44d] bg-[#fff3d6]' : ''
                    }`}
                  >
                    <PixelSprite kind="furniture" id={item.id} size={32} alt={item.name[language]} />
                    <span className="text-[10px] font-bold text-[#352047] truncate w-full text-center">
                      {item.name[language]}
                    </span>
                    <span className="text-[10px] font-bold text-[#7d59a8] tabular-nums">×{qty}</span>
                  </button>
                );
              })
            ))}

          {(tab === 'wallpaper' || tab === 'floor') &&
            ownedThemeList.map((theme) => {
              const active =
                tab === 'wallpaper'
                  ? activeWallpaperId === theme.id
                  : activeFloorId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  data-theme-pick={theme.id}
                  onClick={() =>
                    tab === 'wallpaper'
                      ? onApplyWallpaperTheme(theme.id)
                      : onApplyFloorTheme(theme.id)
                  }
                  className={`pixel-card p-2 w-32 shrink-0 flex flex-col items-center gap-1 cursor-pointer ${
                    active ? 'ring-3 ring-[#69c964] bg-[#eefce9]' : ''
                  }`}
                >
                  <div className="w-full h-8 rounded border border-[#3a2449] flex overflow-hidden">
                    <div
                      className="flex-1"
                      style={{ backgroundColor: tab === 'wallpaper' ? theme.wallTop : theme.floorA }}
                    />
                    <div
                      className="flex-1"
                      style={{ backgroundColor: tab === 'wallpaper' ? theme.wallBottom : theme.floorB }}
                    />
                    <div className="flex-1" style={{ backgroundColor: theme.trim }} />
                  </div>
                  <span className="text-[11px] font-bold text-[#352047] truncate w-full text-center">
                    {theme.name[language]}
                  </span>
                </button>
              );
            })}

          {tab === 'lighting' && (
            <div className="flex items-center gap-2">
              {/* Lighting Presets */}
              <div className="pixel-card p-1.5 shrink-0 flex flex-col gap-1 bg-[#fff9ff]">
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#5c3d85]">
                  <Sparkles className="w-3 h-3" />
                  <span>{txt.lightingLabel}</span>
                </div>
                <div className="flex gap-1">
                  {lightingOptions.map((preset) => {
                    const active = roomState.lightingPreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        data-lighting-preset={preset}
                        onClick={() => onChangeLighting(preset)}
                        className={`px-2 py-1 rounded text-[10px] font-bold border border-[#3a2449] cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#ffd84d] text-[#352047]'
                            : 'bg-white text-[#5c4478] hover:bg-[#f6efff]'
                        }`}
                      >
                        {txt.lightingPresets[preset]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Saved Layouts for this pet */}
              {roomState.savedLayouts.length > 0 && (
                <div className="pixel-card p-1.5 shrink-0 flex flex-col gap-1 bg-[#fff9ff]">
                  <div className="text-[10px] font-bold text-[#5c3d85]">{txt.savedRoomLayouts}</div>
                  <div className="flex gap-1">
                    {roomState.savedLayouts.map((sl, idx) => (
                      <button
                        key={`${sl.name}_${idx}`}
                        type="button"
                        onClick={() => onApplySavedLayout(idx)}
                        className="px-2 py-1 rounded text-[10px] font-bold border border-[#3a2449] bg-[#eef8ff] text-[#352047] hover:bg-[#d8eeff] cursor-pointer whitespace-nowrap"
                      >
                        {sl.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Room Themes */}
              {ownedThemeList.map((theme) => {
                const active = roomState.themeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onApplyFullTheme(theme.id)}
                    className={`pixel-card p-1.5 w-28 shrink-0 flex flex-col items-center gap-1 cursor-pointer ${
                      active ? 'ring-3 ring-[#69c964] bg-[#eefce9]' : ''
                    }`}
                  >
                    <div className="w-full h-6 rounded border border-[#3a2449] flex overflow-hidden">
                      <div className="flex-1" style={{ backgroundColor: theme.wallTop }} />
                      <div className="flex-1" style={{ backgroundColor: theme.floorA }} />
                      <div className="flex-1" style={{ backgroundColor: theme.trim }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#352047] truncate w-full text-center">
                      {theme.name[language]}
                    </span>
                  </button>
                );
              })}

              {/* Restore Signature Room */}
              <PixelButton
                variant="cream"
                size="sm"
                onClick={onRestoreSignatureRoom}
                className="shrink-0"
                data-testid="restore-signature-room"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{txt.restoreSignatureRoom}</span>
              </PixelButton>
            </div>
          )}
        </div>

        {/* Selected controls + Cancel / Save buttons matching reference */}
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          {selectedPlacedDef && (
            <>
              {selectedPlacedDef.rotatable && (
                <PixelButton variant="cream" size="sm" onClick={onRotateSelected}>
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{txt.rotate}</span>
                </PixelButton>
              )}
              <PixelButton variant="danger" size="sm" onClick={onRemoveSelected}>
                <Trash2 className="w-3.5 h-3.5" />
                <span>{txt.remove}</span>
              </PixelButton>
            </>
          )}
          <PixelButton
            variant="danger"
            size="sm"
            onClick={onCancelLayout}
            data-testid="decorate-cancel"
          >
            {txt.cancel}
          </PixelButton>
          <PixelButton
            variant="green"
            size="sm"
            onClick={onSaveLayout}
            data-testid="decorate-save"
          >
            {txt.saveLayout}
          </PixelButton>
        </div>
      </div>
    </div>
  );
};
