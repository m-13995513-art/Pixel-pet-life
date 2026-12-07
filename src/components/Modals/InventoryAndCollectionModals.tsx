import React, { useMemo, useState } from 'react';
import { CLOTHING_ITEMS, CLOTHING_MAP } from '../../data/fashion';
import { FOOD_ITEMS, FOOD_MAP } from '../../data/foods';
import { FURNITURE_ITEMS, FURNITURE_MAP, TOY_ITEMS, TOY_MAP } from '../../data/furniture';
import { getRoomBlueprintForSpecies } from '../../data/petRooms';
import { PET_SPECIES } from '../../data/pets';
import { ACHIEVEMENT_DEFS, SPECIAL_EVENTS } from '../../data/questsAndAchievements';
import { getDiscardRefundCoins, getInventoryTotalUnits } from '../../engine/petSimulation';
import { t } from '../../i18n/translations';
import {
  ActiveModal,
  Language,
  OwnedPet,
  PetCategory,
  SaveData
} from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import {
  ConfirmDialog,
  CurrencyCounter,
  EmptyState,
  PetPortrait,
  PixelButton,
  PixelSlotCard,
  PixelTabs,
  RarityStars
} from '../ui/PixelUI';
import { ModalShell } from './ModalShell';

/* === INVENTORY MODAL (With N/100 capacity, All tab, Use / Discard / Sort) === */
interface InventoryModalProps {
  save: SaveData;
  onFeed: (foodId: string) => void;
  onPlayToy: (toyId: string) => void;
  onStartDecorate: (furnId: string) => void;
  onEquipFashion: (fashionId: string) => void;
  onDiscardItem: (kind: 'food' | 'furniture' | 'fashion' | 'toy', id: string, refundCoins: number) => void;
  onSortBag: () => void;
  onClose: () => void;
}

type BagTab = 'all' | 'food' | 'toys' | 'furniture' | 'fashion' | 'collectibles';

interface BagEntry {
  key: string;
  kind: 'food' | 'furniture' | 'fashion' | 'toy' | 'collectible';
  id: string;
  name: string;
  desc: string;
  qty: number;
  price: number;
}

export const InventoryModal: React.FC<InventoryModalProps> = ({
  save,
  onFeed,
  onPlayToy,
  onStartDecorate,
  onEquipFashion,
  onDiscardItem,
  onSortBag,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [tab, setTab] = useState<BagTab>('all');
  const [sortedDesc, setSortedDesc] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState<BagEntry | null>(null);

  const totalUnits = getInventoryTotalUnits(save);
  const allCollectibles = SPECIAL_EVENTS.flatMap((e) => e.collectibles);

  const entries = useMemo<BagEntry[]>(() => {
    const list: BagEntry[] = [];
    if (tab === 'all' || tab === 'food') {
      FOOD_ITEMS.filter((f) => (save.foodInventory[f.id] || 0) > 0).forEach((f) =>
        list.push({
          key: `food:${f.id}`,
          kind: 'food',
          id: f.id,
          name: f.name[lang],
          desc: f.description[lang],
          qty: save.foodInventory[f.id],
          price: f.price
        })
      );
    }
    if (tab === 'all' || tab === 'toys') {
      TOY_ITEMS.filter((tItem) => save.toyInventory.includes(tItem.id)).forEach((tItem) =>
        list.push({
          key: `toy:${tItem.id}`,
          kind: 'toy',
          id: tItem.id,
          name: tItem.name[lang],
          desc: tItem.description[lang],
          qty: 1,
          price: tItem.price
        })
      );
    }
    if (tab === 'all' || tab === 'furniture') {
      FURNITURE_ITEMS.filter((f) => (save.furnitureInventory[f.id] || 0) > 0).forEach((f) =>
        list.push({
          key: `furniture:${f.id}`,
          kind: 'furniture',
          id: f.id,
          name: f.name[lang],
          desc: f.description[lang],
          qty: save.furnitureInventory[f.id],
          price: f.price
        })
      );
    }
    if (tab === 'all' || tab === 'fashion') {
      CLOTHING_ITEMS.filter((c) => save.fashionInventory.includes(c.id)).forEach((c) =>
        list.push({
          key: `fashion:${c.id}`,
          kind: 'fashion',
          id: c.id,
          name: c.name[lang],
          desc: c.description[lang],
          qty: 1,
          price: c.price
        })
      );
    }
    if (tab === 'all' || tab === 'collectibles') {
      allCollectibles
        .filter((col) => save.collectiblesInventory.includes(col.id))
        .forEach((col) =>
          list.push({
            key: `collectible:${col.id}`,
            kind: 'collectible',
            id: col.id,
            name: col.name[lang],
            desc: lang === 'zh' ? '季节庆典珍藏纪念品' : 'Seasonal event keepsake',
            qty: 1,
            price: 0
          })
        );
    }

    if (sortedDesc) {
      list.sort((a, b) => b.qty - a.qty || a.name.localeCompare(b.name));
    }
    return list;
  }, [tab, save, lang, sortedDesc, allCollectibles]);

  const selectedEntry = entries.find((e) => e.key === selectedKey) || entries[0] || null;

  const tabs: { id: BagTab; label: string }[] = [
    { id: 'all', label: lang === 'zh' ? '全部' : 'All' },
    { id: 'food', label: lang === 'zh' ? '食物' : 'Food' },
    { id: 'toys', label: lang === 'zh' ? '玩具' : 'Toys' },
    { id: 'furniture', label: lang === 'zh' ? '家具' : 'Furniture' },
    { id: 'fashion', label: lang === 'zh' ? '服饰' : 'Fashion' },
    { id: 'collectibles', label: lang === 'zh' ? '藏品' : 'Keepsakes' }
  ];

  const handleUseEntry = (entry: BagEntry) => {
    if (entry.kind === 'food') onFeed(entry.id);
    else if (entry.kind === 'toy') onPlayToy(entry.id);
    else if (entry.kind === 'furniture') onStartDecorate(entry.id);
    else if (entry.kind === 'fashion') onEquipFashion(entry.id);
  };

  return (
    <ModalShell
      title={txt.inventory}
      icon="bag"
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      headerRight={
        <span
          data-testid="bag-capacity"
          className="bg-[#4e3470] border-2 border-[#251335] rounded px-2.5 py-0.5 text-xs font-bold text-[#ffe46b] tabular-nums"
        >
          {totalUnits}/100
        </span>
      }
    >
      <PixelTabs tabs={tabs} activeId={tab} onChange={setTab} className="mb-3" />

      {entries.length === 0 ? (
        <EmptyState
          icon="bag"
          message={
            lang === 'zh'
              ? '该背包分类暂时空空的，去商店挑选喜欢的物品吧！'
              : 'This bag tab is empty. Visit the Shop to pick up cozy items!'
          }
        />
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-[42vh] overflow-y-auto pixel-scroll pr-1">
          {entries.map((entry) => {
            const isSel = selectedEntry?.key === entry.key;
            const spriteKind = entry.kind === 'collectible' ? 'ui' : entry.kind;
            const spriteId = entry.kind === 'collectible' ? 'gift' : entry.id;
            return (
              <PixelSlotCard
                key={entry.key}
                selected={isSel}
                badge={entry.qty > 1 ? `×${entry.qty}` : undefined}
                onClick={() => setSelectedKey(entry.key)}
              >
                <div className="w-10 h-10 rounded bg-[#f3ebff] border border-[#3a2449] flex items-center justify-center">
                  <PixelSprite kind={spriteKind} id={spriteId} size={30} alt={entry.name} />
                </div>
                <div className="text-[11px] font-bold text-[#352047] truncate w-full text-center">
                  {entry.name}
                </div>
              </PixelSlotCard>
            );
          })}
        </div>
      )}

      {/* Selected Item Info + Use / Discard / Sort Footer matching Reference */}
      <div className="mt-3 pixel-card p-2.5 bg-[#fff9ff] flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex-1 min-w-0 w-full">
          {selectedEntry ? (
            <div className="flex items-center gap-2">
              <PixelSprite
                kind={selectedEntry.kind === 'collectible' ? 'ui' : selectedEntry.kind}
                id={selectedEntry.kind === 'collectible' ? 'gift' : selectedEntry.id}
                size={28}
                alt={selectedEntry.name}
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#352047] truncate">{selectedEntry.name}</div>
                <div className="text-[11px] text-[#6e5885] line-clamp-1">{selectedEntry.desc}</div>
              </div>
            </div>
          ) : (
            <div className="text-xs font-bold text-[#6e5885]">
              {lang === 'zh' ? '点击上方背包格子查看物品详情' : 'Select a slot above to inspect item'}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <PixelButton
            variant="blue"
            size="sm"
            disabled={!selectedEntry || selectedEntry.kind === 'collectible'}
            onClick={() => selectedEntry && handleUseEntry(selectedEntry)}
            className="flex-1 sm:flex-initial"
            data-testid="bag-use-btn"
          >
            {selectedEntry?.kind === 'furniture'
              ? txt.place
              : selectedEntry?.kind === 'fashion'
              ? txt.equip
              : txt.use}
          </PixelButton>
          <PixelButton
            variant="pink"
            size="sm"
            disabled={!selectedEntry || selectedEntry.kind === 'collectible'}
            onClick={() => selectedEntry && setConfirmDiscard(selectedEntry)}
            className="flex-1 sm:flex-initial"
            data-testid="bag-discard-btn"
          >
            {txt.discard}
          </PixelButton>
          <PixelButton
            variant="green"
            size="sm"
            onClick={() => {
              setSortedDesc((v) => !v);
              onSortBag();
            }}
            className="flex-1 sm:flex-initial"
            data-testid="bag-sort-btn"
          >
            {txt.sortBag}
          </PixelButton>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(confirmDiscard)}
        title={txt.discard}
        message={
          confirmDiscard
            ? lang === 'zh'
              ? `确定要丢弃/回收 1 个「${confirmDiscard.name}」吗？可返还 ${getDiscardRefundCoins(
                  confirmDiscard.price
                )} 金币！`
              : `Discard 1 × ${confirmDiscard.name} for ${getDiscardRefundCoins(
                  confirmDiscard.price
                )} Coins refund?`
            : ''
        }
        confirmLabel={txt.confirm}
        cancelLabel={txt.cancel}
        danger
        onCancel={() => setConfirmDiscard(null)}
        onConfirm={() => {
          if (confirmDiscard && confirmDiscard.kind !== 'collectible') {
            onDiscardItem(
              confirmDiscard.kind,
              confirmDiscard.id,
              getDiscardRefundCoins(confirmDiscard.price)
            );
          }
          setConfirmDiscard(null);
        }}
      />
    </ModalShell>
  );
};

/* === PET COLLECTION & ADOPTION MODAL (36 PETS matching reference "宠物收集图鉴 1/36") === */
interface PetCollectionModalProps {
  save: SaveData;
  onSelectPet: (petUid: string) => void;
  onAdoptPet: (speciesId: string, nickname: string) => void;
  onRenamePet: (petUid: string, nickname: string) => void;
  onClose: () => void;
}

export const PetCollectionModal: React.FC<PetCollectionModalProps> = ({
  save,
  onSelectPet,
  onAdoptPet,
  onRenamePet,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [cat, setCat] = useState<PetCategory | 'all'>('all');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>(
    save.pets.find((p) => p.uid === save.activePetUid)?.speciesId || 'cat_ragdoll'
  );
  const [customNick, setCustomNick] = useState('');

  const cats: { id: PetCategory | 'all'; label: string }[] = [
    { id: 'all', label: lang === 'zh' ? '全部' : 'All' },
    { id: 'cats', label: txt.categories.cats },
    { id: 'dogs', label: txt.categories.dogs },
    { id: 'rabbits', label: txt.categories.rabbits },
    { id: 'bears', label: txt.categories.bears },
    { id: 'birds', label: txt.categories.birds },
    { id: 'fantasy', label: txt.categories.fantasy },
    { id: 'aquatic', label: txt.categories.aquatic }
  ];

  const list = PET_SPECIES.filter((p) => cat === 'all' || p.category === cat);
  const selectedSp = PET_SPECIES.find((p) => p.id === selectedSpeciesId) || PET_SPECIES[0];
  const ownedInstance: OwnedPet | undefined = save.pets.find((p) => p.speciesId === selectedSp.id);
  const isCurrentActive = ownedInstance?.uid === save.activePetUid;

  const favFoods = selectedSp.favoriteFoods
    .map((id) => FOOD_MAP[id]?.name[lang])
    .filter(Boolean)
    .slice(0, 2)
    .join(' · ');
  const favToys = selectedSp.favoriteToys
    .map((id) => TOY_MAP[id]?.name[lang])
    .filter(Boolean)
    .slice(0, 1)
    .join('');

  return (
    <ModalShell
      title={`${txt.petCollection} (${save.pets.length}/${PET_SPECIES.length})`}
      icon="paw"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerRight={<CurrencyCounter kind="coin" value={save.coins} />}
    >
      <PixelTabs tabs={cats} activeId={cat} onChange={setCat} className="mb-3" />

      <div className="flex flex-col md:flex-row gap-3">
        {/* Grid with lock icons for unowned pets */}
        <div className="flex-1 grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[52vh] overflow-y-auto pixel-scroll pr-1">
          {list.map((sp) => {
            const owned = save.pets.some((p) => p.speciesId === sp.id);
            const selected = selectedSpeciesId === sp.id;
            return (
              <PixelSlotCard
                key={sp.id}
                selected={selected}
                locked={!owned}
                onClick={() => {
                  setSelectedSpeciesId(sp.id);
                  setCustomNick('');
                }}
              >
                <div className="relative">
                  <PixelSprite kind="pet" id={sp.id} size={46} alt={sp.name[lang]} />
                  {!owned && (
                    <span
                      title={lang === 'zh' ? '待收养解锁' : 'Adopt to Unlock'}
                      className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#e3d8f5] border border-[#3a2449] flex items-center justify-center"
                    >
                      <PixelSprite kind="ui" id="lock" size={14} alt="Locked" />
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-[#352047] truncate w-full text-center">
                  {sp.name[lang]}
                </span>
                {owned ? (
                  <span className="text-[9px] font-bold text-[#3d8f44]">★ {txt.owned}</span>
                ) : (
                  <span className="text-[10px] font-bold text-[#8a65b8] tabular-nums">
                    {sp.adoptPrice}G
                  </span>
                )}
              </PixelSlotCard>
            );
          })}
        </div>

        {/* Detail Card matching reference right-side detail card with Likes & RarityStars */}
        <div className="pixel-card p-3 md:w-68 shrink-0 flex flex-col items-center text-center gap-2 bg-[#fff9ff]">
          <PetPortrait
            speciesId={selectedSp.id}
            name={selectedSp.name[lang]}
            size={76}
            stage={ownedInstance?.stage}
            language={lang}
            className="w-24 h-24"
          />
          <div className="text-base font-bold text-[#352047]">
            {ownedInstance ? ownedInstance.nickname : selectedSp.name[lang]}
          </div>
          <RarityStars rarity={selectedSp.rarity} />
          <div className="text-xs font-bold text-[#7d59a8]">
            {selectedSp.breed[lang]} · {txt.rarities[selectedSp.rarity]} ·{' '}
            {txt.personalities[selectedSp.personality]}
          </div>
          <p className="text-xs text-[#5c4478] leading-relaxed">{selectedSp.description[lang]}</p>

          {/* Likes / Favorite Toy / Signature Room rows */}
          <div className="w-full bg-[#f6efff] border border-[#d6c6ef] rounded-md p-2 text-left text-[11px] space-y-1">
            <div className="font-bold text-[#5c3d85] truncate">
              🏠 {save.roomByPetUid?.[ownedInstance?.uid || '']?.roomName[lang] || getRoomBlueprintForSpecies(selectedSp.id).roomName[lang]}
            </div>
            <div className="font-bold text-[#3d8f44]">
              ♥ {txt.likes}: <span className="text-[#352047]">{favFoods || '—'}</span>
            </div>
            {favToys && (
              <div className="font-bold text-[#7d59a8]">
                ★ {lang === 'zh' ? '最爱玩具' : 'Fav Toy'}:{' '}
                <span className="text-[#352047]">{favToys}</span>
              </div>
            )}
          </div>

          {ownedInstance ? (
            <div className="w-full space-y-2 mt-1">
              <div className="flex gap-1">
                <input
                  type="text"
                  maxLength={12}
                  value={customNick}
                  onChange={(e) => setCustomNick(e.target.value)}
                  placeholder={ownedInstance.nickname}
                  className="flex-1 min-w-0 px-2 py-1 rounded border-2 border-[#3a2449] text-xs font-bold bg-white"
                />
                <PixelButton
                  variant="cream"
                  size="xs"
                  disabled={!customNick.trim()}
                  onClick={() => {
                    onRenamePet(ownedInstance.uid, customNick.trim());
                    setCustomNick('');
                  }}
                >
                  {lang === 'zh' ? '改名' : 'Rename'}
                </PixelButton>
              </div>
              <PixelButton
                variant={isCurrentActive ? 'cream' : 'gold'}
                size="sm"
                disabled={isCurrentActive}
                data-testid={`switch-pet-${ownedInstance.speciesId}`}
                onClick={() => onSelectPet(ownedInstance.uid)}
                className="w-full"
              >
                {isCurrentActive
                  ? txt.activePet
                  : lang === 'zh'
                  ? '前往专属房间'
                  : 'Enter Pet Room'}
              </PixelButton>
            </div>
          ) : (
            <div className="w-full space-y-2 mt-1">
              <input
                type="text"
                maxLength={12}
                value={customNick}
                onChange={(e) => setCustomNick(e.target.value)}
                placeholder={selectedSp.name[lang]}
                className="w-full px-2 py-1.5 rounded border-2 border-[#3a2449] text-xs font-bold bg-white"
              />
              <PixelButton
                variant="green"
                size="sm"
                disabled={save.coins < selectedSp.adoptPrice}
                onClick={() => onAdoptPet(selectedSp.id, customNick.trim() || selectedSp.name[lang])}
                className="w-full"
              >
                <span>{txt.adopt}</span>
                <PixelSprite kind="ui" id="coin" size={14} alt="Coin" />
                <span className="tabular-nums">{selectedSp.adoptPrice}</span>
              </PixelButton>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};

/* === COLLECTION BOOK (FOODS, TOYS, FURNITURE, FASHION, PETS, KEEPSAKES, TROPHIES) === */
interface CollectionBookModalProps {
  save: SaveData;
  onClaimMilestone: (milestoneId: string, coins: number) => void;
  onClose: () => void;
}

export const CollectionBookModal: React.FC<CollectionBookModalProps> = ({
  save,
  onClaimMilestone,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [sec, setSec] = useState<
    'pets' | 'foods' | 'toys' | 'furniture' | 'fashion' | 'collectibles' | 'achievements'
  >('foods');

  const sections: { id: typeof sec; label: string }[] = [
    { id: 'foods', label: lang === 'zh' ? '食物图鉴' : 'Food Collection' },
    { id: 'toys', label: lang === 'zh' ? '玩具图鉴' : 'Toy Collection' },
    { id: 'furniture', label: lang === 'zh' ? '家具图鉴' : 'Furniture Collection' },
    { id: 'fashion', label: lang === 'zh' ? '服饰图鉴' : 'Wardrobe Book' },
    { id: 'pets', label: lang === 'zh' ? '宠物图鉴' : 'Pet Book' },
    { id: 'collectibles', label: lang === 'zh' ? '纪念藏品' : 'Keepsakes' },
    { id: 'achievements', label: lang === 'zh' ? '成就徽章' : 'Trophies' }
  ];

  const entries = (() => {
    if (sec === 'pets') {
      return PET_SPECIES.map((p) => ({
        id: p.id,
        kind: 'pet' as const,
        name: p.name[lang],
        desc: p.description[lang],
        found: save.discoveredPets.includes(p.id)
      }));
    }
    if (sec === 'foods') {
      return FOOD_ITEMS.map((f) => ({
        id: f.id,
        kind: 'food' as const,
        name: f.name[lang],
        desc: f.description[lang],
        found: save.discoveredFoods.includes(f.id)
      }));
    }
    if (sec === 'furniture') {
      return FURNITURE_ITEMS.map((f) => ({
        id: f.id,
        kind: 'furniture' as const,
        name: f.name[lang],
        desc: f.description[lang],
        found: save.discoveredFurniture.includes(f.id)
      }));
    }
    if (sec === 'fashion') {
      return CLOTHING_ITEMS.map((c) => ({
        id: c.id,
        kind: 'fashion' as const,
        name: c.name[lang],
        desc: c.description[lang],
        found: save.discoveredFashion.includes(c.id)
      }));
    }
    if (sec === 'toys') {
      return TOY_ITEMS.map((tItem) => ({
        id: tItem.id,
        kind: 'toy' as const,
        name: tItem.name[lang],
        desc: tItem.description[lang],
        found: save.discoveredToys.includes(tItem.id)
      }));
    }
    if (sec === 'collectibles') {
      return SPECIAL_EVENTS.flatMap((e) => e.collectibles).map((col) => ({
        id: col.id,
        kind: 'ui' as const,
        iconOverride: 'gift',
        name: col.name[lang],
        desc: lang === 'zh' ? '季节活动珍藏纪念品' : 'Seasonal Event Collectible',
        found: save.collectiblesInventory.includes(col.id)
      }));
    }
    return ACHIEVEMENT_DEFS.map((a) => ({
      id: a.id,
      kind: 'ui' as const,
      iconOverride: 'trophy',
      name: a.title[lang],
      desc: a.description[lang],
      found: save.unlockedAchievements.includes(a.id)
    }));
  })();

  const foundCount = entries.filter((e) => e.found).length;
  const pct = Math.round((foundCount / Math.max(1, entries.length)) * 100);
  const milestoneId = `ms_${sec}_50`;
  const canClaimMilestone = pct >= 50 && !save.claimedCollectionMilestones.includes(milestoneId);

  return (
    <ModalShell
      title={`${txt.collectionBook} · ${foundCount}/${entries.length} (${pct}%)`}
      icon="quests"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerRight={
        canClaimMilestone ? (
          <PixelButton variant="gold" size="xs" onClick={() => onClaimMilestone(milestoneId, 300)}>
            {lang === 'zh' ? '50%收集奖励 +300G' : '50% Bonus +300G'}
          </PixelButton>
        ) : undefined
      }
    >
      <PixelTabs tabs={sections} activeId={sec} onChange={setSec} className="mb-3" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[55vh] overflow-y-auto pixel-scroll pr-1">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className={`pixel-card p-2 flex items-center gap-2 relative ${
              entry.found ? '' : 'bg-[#e3d9f2] opacity-75'
            }`}
          >
            <div className="relative shrink-0">
              <div className={entry.found ? '' : 'brightness-0 opacity-25'}>
                <PixelSprite
                  kind={entry.kind}
                  id={'iconOverride' in entry && entry.iconOverride ? entry.iconOverride : entry.id}
                  size={32}
                  alt={entry.found ? entry.name : 'Undiscovered'}
                />
              </div>
              {!entry.found && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <PixelSprite kind="ui" id="lock" size={16} alt="Locked" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#352047] truncate">
                {entry.found ? entry.name : '???'}
              </div>
              <div className="text-[10px] text-[#6e5885] line-clamp-2 leading-tight">
                {entry.found ? entry.desc : lang === 'zh' ? '尚未解锁，继续探索吧！' : 'Undiscovered'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

/* === MORE MENU HUB === */
interface MoreMenuModalProps {
  language: Language;
  onNavigate: (modal: Exclude<ActiveModal, null>) => void;
  onClose: () => void;
}

export const MoreMenuModal: React.FC<MoreMenuModalProps> = ({
  language,
  onNavigate,
  onClose
}) => {
  const txt = t(language);
  const items: { id: Exclude<ActiveModal, null>; label: string; desc: string; icon: string }[] = [
    {
      id: 'arcade',
      label: txt.minigames,
      desc: language === 'zh' ? '8款像素街机小游戏赚金币！' : '8 playable arcade mini-games!',
      icon: 'arcade'
    },
    {
      id: 'growth',
      label: txt.petGrowth,
      desc: language === 'zh' ? '查看成长阶段、里程碑与解锁动作' : 'Evolution milestones & unlocked stages',
      icon: 'growth'
    },
    {
      id: 'pets',
      label: txt.petCollection,
      desc:
        language === 'zh'
          ? `收养或切换${PET_SPECIES.length}种原创萌宠专属房间`
          : `Adopt & switch ${PET_SPECIES.length} unique pet rooms`,
      icon: 'paw'
    },
    {
      id: 'collection',
      label: txt.collectionBook,
      desc: language === 'zh' ? '食物/玩具/家具/服饰/成就百科' : 'Food, toy, decor & trophy encyclopedia',
      icon: 'quests'
    },
    {
      id: 'photo',
      label: txt.photoMode,
      desc: language === 'zh' ? '选择相框与动作拍摄可爱房间照片' : 'Frame & pose for cozy bedroom snapshots',
      icon: 'camera'
    },
    {
      id: 'memories',
      label: txt.memoryAlbum,
      desc: language === 'zh' ? '查看成长日记与拍摄的相册留念' : 'Growth diary & saved photo album',
      icon: 'heart'
    },
    {
      id: 'saveload',
      label: txt.saveLoad,
      desc: language === 'zh' ? '多槽位存档、读档与JSON备份' : 'Multi-slot Save, Load & JSON backup',
      icon: 'save'
    },
    {
      id: 'settings',
      label: txt.settings,
      desc: language === 'zh' ? '音量、语言、减少动态与昼夜光照' : 'Audio, language, motion & lighting',
      icon: 'settings'
    }
  ];

  return (
    <ModalShell title={txt.more} icon="more" onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            data-more-target={item.id}
            onClick={() => onNavigate(item.id)}
            className="pixel-btn pixel-card p-3 flex items-center gap-3 text-left hover:bg-[#fff2db]"
          >
            <div className="w-11 h-11 rounded-lg bg-[#efe5ff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
              <PixelSprite kind="ui" id={item.icon} size={30} alt={item.label} />
            </div>
            <div>
              <div className="text-sm font-bold text-[#352047]">{item.label}</div>
              <div className="text-xs text-[#6e5885]">{item.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </ModalShell>
  );
};
