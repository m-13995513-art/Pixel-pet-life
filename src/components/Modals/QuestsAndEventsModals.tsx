import React, { useState } from 'react';
import { ACHIEVEMENT_DEFS, QUEST_DEFS, SPECIAL_EVENTS } from '../../data/questsAndAchievements';
import {
  getClaimableAchievements,
  getClaimableQuests,
  getMetricValue,
  getQuestProgressValue
} from '../../engine/petSimulation';
import { t } from '../../i18n/translations';
import { QuestCategory, SaveData } from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import {
  ConfirmDialog,
  CurrencyCounter,
  EmptyState,
  PixelButton,
  PixelProgressBar,
  PixelTabs
} from '../ui/PixelUI';
import { ModalShell } from './ModalShell';

/* === QUESTS & ACHIEVEMENTS MODAL === */
interface QuestsAchievementsModalProps {
  save: SaveData;
  initialTab: 'quests' | 'achievements';
  onClaimQuest: (questId: string) => void;
  onClaimAllQuests: () => void;
  onClaimAchievement: (achId: string) => void;
  onClaimAllAchievements: () => void;
  onClose: () => void;
}

export const QuestsAchievementsModal: React.FC<QuestsAchievementsModalProps> = ({
  save,
  initialTab,
  onClaimQuest,
  onClaimAllQuests,
  onClaimAchievement,
  onClaimAllAchievements,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [mainTab, setMainTab] = useState<'quests' | 'achievements'>(initialTab);
  const [qCat, setQCat] = useState<QuestCategory>('daily');

  const claimableQuestsList = getClaimableQuests(save);
  const claimableAchsList = getClaimableAchievements(save);

  const qCats: { id: QuestCategory; label: string }[] = [
    { id: 'daily', label: lang === 'zh' ? '每日' : 'Daily' },
    { id: 'weekly', label: lang === 'zh' ? '每周' : 'Weekly' },
    { id: 'growth', label: lang === 'zh' ? '成长' : 'Growth' },
    { id: 'collection', label: lang === 'zh' ? '收集' : 'Collection' },
    { id: 'furniture', label: lang === 'zh' ? '装修' : 'Decor' },
    { id: 'minigame', label: lang === 'zh' ? '小游戏' : 'Mini-Games' },
    { id: 'hidden', label: lang === 'zh' ? '隐藏' : 'Hidden' }
  ];

  const quests = QUEST_DEFS.filter((q) => q.category === qCat);
  const readyCount =
    mainTab === 'quests' ? claimableQuestsList.length : claimableAchsList.length;

  return (
    <ModalShell
      title={txt.questsAchievements}
      icon={mainTab === 'quests' ? 'quests' : 'trophy'}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      headerRight={
        <PixelButton
          variant={readyCount > 0 ? 'gold' : 'cream'}
          size="xs"
          disabled={readyCount === 0}
          data-testid={mainTab === 'quests' ? 'collect-all-quests' : 'collect-all-achievements'}
          onClick={mainTab === 'quests' ? onClaimAllQuests : onClaimAllAchievements}
        >
          {txt.collectAll} ({readyCount})
        </PixelButton>
      }
    >
      {/* Top 2 Tabs matching reference "任务 | 成就" */}
      <div className="flex gap-2 mb-3">
        <PixelButton
          variant={mainTab === 'quests' ? 'gold' : 'cream'}
          size="md"
          onClick={() => setMainTab('quests')}
          className="flex-1"
        >
          {txt.quests} ({QUEST_DEFS.length})
        </PixelButton>
        <PixelButton
          variant={mainTab === 'achievements' ? 'gold' : 'cream'}
          size="md"
          onClick={() => setMainTab('achievements')}
          className="flex-1"
        >
          {txt.achievements} ({save.unlockedAchievements.length}/{ACHIEVEMENT_DEFS.length})
        </PixelButton>
      </div>

      {mainTab === 'quests' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <PixelTabs
              tabs={qCats}
              activeId={qCat}
              onChange={setQCat}
              tone="purple"
            />
          </div>

          <div className="space-y-2 max-h-[52vh] overflow-y-auto pixel-scroll pr-1">
            {quests.map((q) => {
              const cur = Math.min(q.target, getQuestProgressValue(save, q));
              const claimed = save.claimedQuests.includes(q.id);
              const ready = cur >= q.target && !claimed;

              return (
                <div
                  key={q.id}
                  className={`pixel-card p-2.5 flex items-center gap-3 ${
                    claimed ? 'opacity-65' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-md bg-[#f2e8ff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                    <PixelSprite
                      kind="ui"
                      id={
                        q.icon === 'sofa'
                          ? 'decorate'
                          : q.icon === 'shirt'
                          ? 'fashion'
                          : q.icon === 'food'
                          ? 'feed'
                          : q.icon === 'toy'
                          ? 'play'
                          : q.icon === 'bath'
                          ? 'clean'
                          : q.icon === 'arcade'
                          ? 'arcade'
                          : q.icon === 'trophy'
                          ? 'trophy'
                          : 'quests'
                      }
                      size={26}
                      alt={q.title[lang]}
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-xs sm:text-sm font-bold text-[#352047] truncate">
                      {q.title[lang]}
                    </div>
                    <div className="text-[11px] text-[#6e5885] truncate">{q.description[lang]}</div>
                    <div className="flex items-center gap-2">
                      <PixelProgressBar
                        value={cur}
                        max={q.target}
                        colorClass={ready ? 'from-[#69c964] to-[#ffd84d]' : 'from-[#8b5cf6] to-[#ec4899]'}
                        heightClass="h-2.5"
                      />
                      <span className="text-[10px] font-bold text-[#4a3269] tabular-nums">
                        {cur}/{q.target}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1 text-xs font-bold text-[#b87010] tabular-nums">
                      <PixelSprite kind="ui" id="coin" size={14} alt="Coin" />
                      {q.rewardCoins}
                    </div>
                    <PixelButton
                      variant={ready ? 'gold' : 'cream'}
                      size="xs"
                      disabled={!ready}
                      onClick={() => onClaimQuest(q.id)}
                    >
                      {claimed ? txt.claimed : txt.claim}
                    </PixelButton>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[56vh] overflow-y-auto pixel-scroll pr-1">
          {ACHIEVEMENT_DEFS.map((ach, idx) => {
            const val = Math.min(ach.target, getMetricValue(save, ach.metric));
            const unlocked = save.unlockedAchievements.includes(ach.id);
            const claimed = save.claimedAchievements.includes(ach.id);
            const ready = unlocked && !claimed;
            const medalBg =
              idx % 3 === 0 ? '#ffd84d' : idx % 3 === 1 ? '#9ad4ff' : '#f4a261';

            return (
              <div
                key={ach.id}
                className={`pixel-card p-2.5 flex items-center gap-2.5 ${
                  unlocked ? 'bg-[#fffdf5]' : 'opacity-75 bg-[#ede4f9]'
                }`}
              >
                <div
                  className="w-11 h-11 rounded-full border-2 border-[#3a2449] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: unlocked ? medalBg : '#cbbbe3' }}
                >
                  <PixelSprite
                    kind="ui"
                    id={unlocked ? 'trophy' : 'lock'}
                    size={26}
                    alt={ach.title[lang]}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#352047] truncate">{ach.title[lang]}</div>
                  <div className="text-[10px] text-[#6e5885]">
                    {ach.description[lang]} · <span className="tabular-nums">{val}/{ach.target}</span>
                  </div>
                </div>
                <PixelButton
                  variant={ready ? 'gold' : 'cream'}
                  size="xs"
                  disabled={!ready}
                  onClick={() => onClaimAchievement(ach.id)}
                >
                  {claimed ? txt.claimed : ready ? `+${ach.rewardCoins}G` : `${ach.rewardCoins}G`}
                </PixelButton>
              </div>
            );
          })}
        </div>
      )}
    </ModalShell>
  );
};

/* === SPECIAL EVENTS & ARCHIVE MODAL === */
interface EventsModalProps {
  save: SaveData;
  onActivateEvent: (eventId: string | null) => void;
  onBuyCollectible: (colId: string, price: number) => void;
  onClose: () => void;
}

export const EventsModal: React.FC<EventsModalProps> = ({
  save,
  onActivateEvent,
  onBuyCollectible,
  onClose
}) => {
  const lang = save.settings.language;

  return (
    <ModalShell
      title={lang === 'zh' ? '季节庆典与活动档案馆' : 'Seasonal Events & Archive'}
      icon="gift"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerRight={<CurrencyCounter kind="gem" value={save.eventTokens} />}
    >
      <p className="text-xs font-bold text-[#5c4478] mb-3">
        {lang === 'zh'
          ? '所有节庆活动均已永久收录在档案馆中，随时激活即可切换氛围特效与兑换纪念藏品！'
          : 'All seasonal celebrations are archived permanently! Activate any festival anytime to enjoy ambient effects & token collectibles.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {SPECIAL_EVENTS.map((ev) => {
          const isActive = save.activeEventId === ev.id;
          return (
            <div key={ev.id} className="pixel-card overflow-hidden flex flex-col">
              <div
                className="px-3 py-2 text-white flex items-center justify-between border-b-2 border-[#3a2449]"
                style={{ backgroundColor: ev.bannerColor }}
              >
                <div>
                  <div className="text-[10px] font-bold opacity-90">{ev.season[lang]}</div>
                  <div className="text-sm font-bold">{ev.name[lang]}</div>
                </div>
                <PixelButton
                  variant={isActive ? 'green' : 'gold'}
                  size="xs"
                  onClick={() => onActivateEvent(isActive ? null : ev.id)}
                >
                  {isActive
                    ? lang === 'zh'
                      ? '举办中 (关闭)'
                      : 'Active (Stop)'
                    : lang === 'zh'
                    ? '开启庆典'
                    : 'Activate'}
                </PixelButton>
              </div>
              <div className="p-3 space-y-2.5 flex-1">
                <p className="text-xs text-[#5c4478]">{ev.description[lang]}</p>
                <div className="space-y-1.5">
                  {ev.collectibles.map((col) => {
                    const owned = save.collectiblesInventory.includes(col.id);
                    const canBuy = save.eventTokens >= col.price && !owned;
                    return (
                      <div
                        key={col.id}
                        className="flex items-center justify-between gap-2 bg-[#f6efff] border border-[#d6c6ef] rounded px-2 py-1"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <PixelSprite kind="ui" id="gift" size={18} alt={col.name[lang]} />
                          <span className="text-xs font-bold text-[#352047] truncate">
                            {col.name[lang]}
                          </span>
                        </div>
                        <PixelButton
                          variant={owned ? 'cream' : 'purple'}
                          size="xs"
                          disabled={!canBuy}
                          onClick={() => onBuyCollectible(col.id, col.price)}
                        >
                          {owned ? (
                            lang === 'zh' ? '已收藏' : 'Owned'
                          ) : (
                            <>
                              <PixelSprite kind="ui" id="gem" size={12} alt="Gem" />
                              <span>{col.price}</span>
                            </>
                          )}
                        </PixelButton>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
};

/* === MEMORY ALBUM === */
interface MemoryAlbumModalProps {
  save: SaveData;
  onOpenPhotoMode: () => void;
  onClose: () => void;
}

export const MemoryAlbumModal: React.FC<MemoryAlbumModalProps> = ({
  save,
  onOpenPhotoMode,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);

  return (
    <ModalShell
      title={txt.memoryAlbum}
      icon="heart"
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      headerRight={
        <PixelButton variant="gold" size="xs" onClick={onOpenPhotoMode}>
          <PixelSprite kind="ui" id="camera" size={14} alt="Photo" />
          <span>{txt.photoMode}</span>
        </PixelButton>
      }
    >
      {save.memories.length === 0 ? (
        <EmptyState
          icon="camera"
          message={lang === 'zh' ? '还没有回忆照片，打开拍照模式留念吧！' : 'No memories yet. Open Photo Mode to capture one!'}
          ctaLabel={txt.photoMode}
          onCta={onOpenPhotoMode}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[...save.memories].reverse().map((mem) => (
            <div key={mem.id} className="pixel-card p-3 flex flex-col gap-2">
              {mem.imageDataUrl && (
                <img
                  src={mem.imageDataUrl}
                  alt={mem.title[lang]}
                  className="w-full h-36 object-cover rounded border-2 border-[#3a2449] pixelated"
                />
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#352047]">{mem.title[lang]}</span>
                <span className="text-[10px] font-bold text-[#7d59a8]">{mem.petName}</span>
              </div>
              <p className="text-xs text-[#5c4478]">{mem.caption[lang]}</p>
              <div className="text-[10px] text-[#8f7ba8]">
                {new Date(mem.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
};

/* === SETTINGS MODAL (With Reduced Motion, Language Select, Save/Load, Reset ConfirmDialog) === */
interface SettingsModalProps {
  save: SaveData;
  onUpdateSettings: (patch: Partial<SaveData['settings']>) => void;
  onRenamePlayer: (name: string) => void;
  onOpenLanguageModal: () => void;
  onOpenSaveLoadModal: () => void;
  onResetGame: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  save,
  onUpdateSettings,
  onRenamePlayer,
  onOpenLanguageModal,
  onOpenSaveLoadModal,
  onResetGame,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [nameInput, setNameInput] = useState(save.playerName);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  return (
    <ModalShell title={txt.settings} icon="settings" onClose={onClose} maxWidthClass="max-w-xl">
      <div className="space-y-3.5">
        {/* Language, Lighting & Motion Accessibility */}
        <div className="pixel-card p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#352047]">{txt.languageSelect}</span>
            <PixelButton variant="blue" size="xs" onClick={onOpenLanguageModal}>
              {lang === 'zh' ? '🇨🇳 简体中文' : '🇬🇧 English'}
            </PixelButton>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#352047]">
              {lang === 'zh' ? '房间昼夜光照' : 'Room Lighting'}
            </span>
            <div className="flex gap-1">
              {(['auto', 'day', 'night'] as const).map((m) => (
                <PixelButton
                  key={m}
                  variant={save.settings.timeMode === m ? 'gold' : 'cream'}
                  size="xs"
                  onClick={() => onUpdateSettings({ timeMode: m })}
                >
                  {m === 'auto'
                    ? lang === 'zh'
                      ? '自动'
                      : 'Auto'
                    : m === 'day'
                    ? lang === 'zh'
                      ? '白天'
                      : 'Day'
                    : lang === 'zh'
                    ? '夜晚'
                    : 'Night'}
                </PixelButton>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#352047]">
              {lang === 'zh' ? '减少动态效果 (护眼模式)' : 'Reduced Motion'}
            </span>
            <PixelButton
              variant={save.settings.reducedAnimations ? 'green' : 'cream'}
              size="xs"
              data-testid="toggle-reduced-motion"
              onClick={() =>
                onUpdateSettings({ reducedAnimations: !save.settings.reducedAnimations })
              }
            >
              {save.settings.reducedAnimations
                ? lang === 'zh'
                  ? '已开启'
                  : 'ON'
                : lang === 'zh'
                ? '已关闭'
                : 'OFF'}
            </PixelButton>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#352047]">
              {lang === 'zh' ? '房间爱心与星星粒子' : 'Particle Effects'}
            </span>
            <PixelButton
              variant={save.settings.showParticles ? 'green' : 'cream'}
              size="xs"
              onClick={() => onUpdateSettings({ showParticles: !save.settings.showParticles })}
            >
              {save.settings.showParticles
                ? lang === 'zh'
                  ? '开启'
                  : 'ON'
                : lang === 'zh'
                ? '关闭'
                : 'OFF'}
            </PixelButton>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-bold text-[#352047] shrink-0">
              {lang === 'zh' ? '玩家昵称' : 'Player Name'}
            </span>
            <input
              type="text"
              maxLength={12}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="flex-1 px-2 py-1 rounded border-2 border-[#3a2449] text-xs font-bold bg-white"
            />
            <PixelButton
              variant="green"
              size="xs"
              onClick={() => onRenamePlayer(nameInput.trim() || 'Player')}
            >
              {txt.confirm}
            </PixelButton>
          </div>
        </div>

        {/* Audio Sliders */}
        <div className="pixel-card p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#352047]">
              {lang === 'zh' ? '音频总开关' : 'Audio'}
            </span>
            <PixelButton
              variant={save.settings.muted ? 'danger' : 'green'}
              size="xs"
              onClick={() => onUpdateSettings({ muted: !save.settings.muted })}
            >
              {save.settings.muted
                ? lang === 'zh'
                  ? '已静音'
                  : 'Muted'
                : lang === 'zh'
                ? '开启中'
                : 'Active'}
            </PixelButton>
          </div>
          <label className="flex items-center justify-between gap-3 text-xs font-bold text-[#5c4478]">
            <span>{lang === 'zh' ? '背景音乐' : 'BGM'}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={save.settings.bgmVolume}
              onChange={(e) => onUpdateSettings({ bgmVolume: Number(e.target.value) })}
              className="w-40 accent-[#7d59a8]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-xs font-bold text-[#5c4478]">
            <span>{lang === 'zh' ? '互动音效' : 'SFX'}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={save.settings.sfxVolume}
              onChange={(e) => onUpdateSettings({ sfxVolume: Number(e.target.value) })}
              className="w-40 accent-[#7d59a8]"
            />
          </label>
        </div>

        {/* Save / Load & Reset */}
        <div className="pixel-card p-3 flex flex-wrap items-center justify-between gap-2">
          <PixelButton variant="blue" size="sm" onClick={onOpenSaveLoadModal}>
            <PixelSprite kind="ui" id="save" size={16} alt="Save" />
            <span>{txt.saveLoad}</span>
          </PixelButton>

          <PixelButton
            variant="danger"
            size="sm"
            onClick={() => setConfirmResetOpen(true)}
            data-testid="settings-reset-btn"
          >
            {lang === 'zh' ? '重置游戏存档' : 'Reset Save Data'}
          </PixelButton>
        </div>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title={lang === 'zh' ? '重置游戏存档' : 'Reset Save Data'}
        message={
          lang === 'zh'
            ? '确定要清空当前进度并从零开始吗？此操作无法撤销。'
            : 'Are you sure you want to wipe current progress and start fresh?'
        }
        confirmLabel={txt.confirm}
        cancelLabel={txt.cancel}
        danger
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          onResetGame();
          setConfirmResetOpen(false);
          onClose();
        }}
      />
    </ModalShell>
  );
};
