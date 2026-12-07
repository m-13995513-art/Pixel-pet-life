import React, { useState } from 'react';
import { PET_SPECIES_MAP } from '../../data/pets';
import {
  ADULT_EXP_THRESHOLD,
  TEEN_EXP_THRESHOLD,
  getNextStageExp
} from '../../engine/petSimulation';
import {
  deleteSlot,
  listSaveSlots,
  loadFromSlot,
  saveToSlot
} from '../../engine/saveSystem';
import { t } from '../../i18n/translations';
import { GrowthStage, Language, OwnedPet, PetAnimState, SaveData } from '../../types/game';
import { PixelSprite } from '../PixelSprite';
import {
  ConfirmDialog,
  PetPortrait,
  PixelButton,
  PixelProgressBar,
  RarityStars
} from '../ui/PixelUI';
import { ModalShell } from './ModalShell';

/* === SCREEN 20: PET GROWTH MODAL === */
interface PetGrowthModalProps {
  pet: OwnedPet;
  language: Language;
  onFeedShortcut: () => void;
  onPlayShortcut: () => void;
  onClose: () => void;
}

export const PetGrowthModal: React.FC<PetGrowthModalProps> = ({
  pet,
  language,
  onFeedShortcut,
  onPlayShortcut,
  onClose
}) => {
  const txt = t(language);
  const sp = PET_SPECIES_MAP[pet.speciesId] || PET_SPECIES_MAP.cat_ragdoll;
  const nextExp = getNextStageExp(pet.stage);

  const stages: {
    id: GrowthStage;
    reqExp: number;
    perkZh: string;
    perkEn: string;
  }[] = [
    {
      id: 'baby',
      reqExp: 0,
      perkZh: '解锁基础散步、眨眼、坐下与撒娇气泡',
      perkEn: 'Unlocks cozy walk, blink, sit & heart bubbles'
    },
    {
      id: 'teen',
      reqExp: TEEN_EXP_THRESHOLD,
      perkZh: '体型成长变化 · 互动经验 +15% · 解锁欢呼跃起动作',
      perkEn: 'Larger sprite · +15% Interaction EXP · Unlocks cheer hops'
    },
    {
      id: 'adult',
      reqExp: ADULT_EXP_THRESHOLD,
      perkZh: '完全体姿态 · 全属性恢复加成 · 解锁专属成长纪念',
      perkEn: 'Full grown form · Bonus care recovery · Growth keepsake'
    }
  ];

  const order: GrowthStage[] = ['baby', 'teen', 'adult'];
  const currentIdx = order.indexOf(pet.stage);

  return (
    <ModalShell
      title={`${txt.petGrowth} · ${pet.nickname}`}
      icon="growth"
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Hero Card */}
        <div className="pixel-card p-3.5 bg-[#fff8ff] flex flex-col sm:flex-row items-center gap-3.5">
          <PetPortrait
            speciesId={pet.speciesId}
            name={pet.nickname}
            size={80}
            stage={pet.stage}
            language={language}
            className="w-24 h-24 shrink-0"
          />
          <div className="flex-1 w-full space-y-1.5 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="text-base font-bold text-[#352047]">{pet.nickname}</span>
              <span className="px-2 py-0.5 rounded bg-[#7d59a8] text-white text-[11px] font-bold">
                {txt.stages[pet.stage]}
              </span>
              <RarityStars rarity={sp.rarity} />
            </div>
            <p className="text-xs text-[#6e5885]">
              {language === 'zh'
                ? `累计互动 ${pet.totalInteractions} 次 · 喂食与玩耍都能积累成长经验！`
                : `${pet.totalInteractions} interactions · Feed & play to grow stronger together!`}
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-[#4a3269]">
                <span>{language === 'zh' ? '成长经验值 (Growth EXP)' : 'Growth EXP'}</span>
                <span className="tabular-nums">
                  {pet.stage === 'adult' ? 'MAX' : `${pet.growthExp} / ${nextExp}`}
                </span>
              </div>
              <PixelProgressBar
                value={pet.stage === 'adult' ? nextExp : pet.growthExp}
                max={nextExp}
                colorClass="from-[#8b5cf6] via-[#ec4899] to-[#ffd84d]"
                heightClass="h-4"
                showFraction={pet.stage !== 'adult'}
              />
            </div>
          </div>
        </div>

        {/* 3 Stage Milestone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {stages.map((st, idx) => {
            const reached = idx <= currentIdx;
            const isCurrent = idx === currentIdx;
            return (
              <div
                key={st.id}
                className={`pixel-card p-3 flex flex-col gap-1.5 ${
                  isCurrent
                    ? 'ring-3 ring-[#ffd44d] bg-[#fff5db]'
                    : reached
                    ? 'bg-[#eefce9]'
                    : 'bg-[#ede4f9] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#352047]">{txt.stages[st.id]}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#3a2449] text-white tabular-nums">
                    {st.reqExp} EXP
                  </span>
                </div>
                <p className="text-[11px] text-[#5c4478] leading-snug flex-1">
                  {language === 'zh' ? st.perkZh : st.perkEn}
                </p>
                <div className="text-[11px] font-bold text-[#3d8f44]">
                  {isCurrent
                    ? language === 'zh'
                      ? '★ 当前阶段'
                      : '★ Current Stage'
                    : reached
                    ? language === 'zh'
                      ? '✓ 已达成'
                      : '✓ Reached'
                    : language === 'zh'
                    ? '🔒 待解锁'
                    : '🔒 Locked'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <PixelButton variant="green" size="sm" onClick={onFeedShortcut}>
            <PixelSprite kind="ui" id="feed" size={16} alt="Feed" />
            <span>{txt.feed}</span>
          </PixelButton>
          <PixelButton variant="gold" size="sm" onClick={onPlayShortcut}>
            <PixelSprite kind="ui" id="play" size={16} alt="Play" />
            <span>{txt.play}</span>
          </PixelButton>
        </div>
      </div>
    </ModalShell>
  );
};

/* === SCREEN 22: PHOTO MODE MODAL === */
interface PhotoModeModalProps {
  language: Language;
  petName: string;
  previewDataUrl: string;
  onSetPose: (pose: PetAnimState) => void;
  onCapturePhoto: (frameStyle: string, caption: string) => void;
  onOpenAlbum: () => void;
  onClose: () => void;
}

const FRAMES: { id: string; zh: string; en: string; border: string }[] = [
  { id: 'lavender', zh: '薰衣草经典', en: 'Lavender Classic', border: 'border-[#7d59a8] bg-[#f6efff]' },
  { id: 'rainbow', zh: '彩虹糖果', en: 'Candy Rainbow', border: 'border-[#ff6b9e] bg-[#fff0f6]' },
  { id: 'polaroid', zh: '拍立得日记', en: 'Cozy Polaroid', border: 'border-[#3a2449] bg-[#ffffff]' },
  { id: 'gold', zh: '星光庆典', en: 'Starlight Gold', border: 'border-[#d99b1e] bg-[#fff8dc]' }
];

const POSES: { id: PetAnimState; zh: string; en: string }[] = [
  { id: 'happy', zh: '开心比心', en: 'Happy' },
  { id: 'sit', zh: '乖巧坐坐', en: 'Sit' },
  { id: 'sleep', zh: '甜甜打盹', en: 'Sleepy' },
  { id: 'surprise', zh: '惊喜眨眼', en: 'Surprise' }
];

export const PhotoModeModal: React.FC<PhotoModeModalProps> = ({
  language,
  petName,
  previewDataUrl,
  onSetPose,
  onCapturePhoto,
  onOpenAlbum,
  onClose
}) => {
  const txt = t(language);
  const [frameId, setFrameId] = useState('lavender');
  const [pose, setPose] = useState<PetAnimState>('happy');
  const [caption, setCaption] = useState(
    language === 'zh' ? `${petName}的幸福瞬间 ♥` : `${petName}'s cozy moment ♥`
  );

  const selectedFrame = FRAMES.find((f) => f.id === frameId) || FRAMES[0];

  const handleDownload = () => {
    if (!previewDataUrl) return;
    const a = document.createElement('a');
    a.href = previewDataUrl;
    a.download = `pixel-pet-life-${Date.now()}.png`;
    a.click();
  };

  return (
    <ModalShell
      title={`${txt.photoMode} · ${petName}`}
      icon="camera"
      onClose={onClose}
      maxWidthClass="max-w-2xl"
      headerRight={
        <PixelButton variant="cream" size="xs" onClick={onOpenAlbum}>
          {txt.memoryAlbum}
        </PixelButton>
      }
    >
      <div className="space-y-3">
        {/* Framed Snapshot Preview */}
        <div className={`p-3 rounded-xl border-4 ${selectedFrame.border} shadow-md`}>
          {previewDataUrl ? (
            <img
              src={previewDataUrl}
              alt="Room Snapshot Preview"
              className="w-full h-48 sm:h-60 object-contain rounded border-2 border-[#3a2449] bg-[#241436] pixelated"
            />
          ) : (
            <div className="w-full h-48 flex items-center justify-center text-xs font-bold text-[#6e5885]">
              {language === 'zh' ? '正在准备镜头...' : 'Preparing lens...'}
            </div>
          )}
          <div className="mt-2 text-center text-xs font-bold text-[#352047]">{caption}</div>
        </div>

        {/* Pose Selector */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs font-bold text-[#352047] mb-1">
              {language === 'zh' ? '选择宠物姿势' : 'Pet Pose'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {POSES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPose(p.id);
                    onSetPose(p.id);
                  }}
                  className={`px-2 py-1 rounded border-2 border-[#3a2449] text-xs font-bold cursor-pointer ${
                    pose === p.id ? 'bg-[#ffd84d] text-[#352047]' : 'bg-white text-[#5c4478]'
                  }`}
                >
                  {p[language]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-[#352047] mb-1">
              {language === 'zh' ? '选择相框主题' : 'Photo Frame'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FRAMES.map((fr) => (
                <button
                  key={fr.id}
                  type="button"
                  onClick={() => setFrameId(fr.id)}
                  className={`px-2 py-1 rounded border-2 border-[#3a2449] text-xs font-bold cursor-pointer ${
                    frameId === fr.id ? 'bg-[#ff85b3] text-white' : 'bg-white text-[#5c4478]'
                  }`}
                >
                  {fr[language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <input
          type="text"
          maxLength={40}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={language === 'zh' ? '写一句纪念心情...' : 'Write a cozy caption...'}
          className="w-full px-3 py-1.5 rounded-lg border-2 border-[#3a2449] bg-white text-xs font-bold text-[#352047]"
        />

        <div className="flex flex-wrap gap-2 justify-end">
          <PixelButton variant="blue" size="sm" onClick={handleDownload}>
            {language === 'zh' ? '下载 PNG' : 'Download PNG'}
          </PixelButton>
          <PixelButton
            variant="pink"
            size="md"
            data-testid="photo-snap-save"
            onClick={() => onCapturePhoto(selectedFrame[language], caption)}
          >
            <PixelSprite kind="ui" id="camera" size={16} alt="Snap" />
            <span>{txt.takePhoto}</span>
          </PixelButton>
        </div>
      </div>
    </ModalShell>
  );
};

/* === SCREEN 25: SAVE & LOAD SLOTS MODAL === */
interface SaveLoadModalProps {
  save: SaveData;
  onLoadData: (loaded: SaveData) => void;
  onManualSaveAuto: () => void;
  onExportSave: () => string;
  onImportSave: (jsonStr: string) => boolean;
  onShowToast: (msg: string) => void;
  onClose: () => void;
}

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  save,
  onLoadData,
  onManualSaveAuto,
  onExportSave,
  onImportSave,
  onShowToast,
  onClose
}) => {
  const lang = save.settings.language;
  const txt = t(lang);
  const [slots, setSlots] = useState(() => listSaveSlots());
  const [backupText, setBackupText] = useState('');
  const [confirmAction, setConfirmAction] = useState<{
    type: 'load' | 'delete';
    slotId: string;
  } | null>(null);

  const refreshSlots = () => setSlots(listSaveSlots());

  return (
    <ModalShell title={txt.saveLoad} icon="save" onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="space-y-3">
        {/* Auto-save summary */}
        <div className="pixel-card p-3 bg-[#eefce9] flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-[#1d5e24]">
              {lang === 'zh' ? '自动存档 (Auto-Save)' : 'Auto-Save Slot'}
            </div>
            <div className="text-[11px] text-[#3d8f44]">
              {save.playerName} · Lv.{save.playerLevel} · {save.coins}G
            </div>
          </div>
          <PixelButton
            variant="green"
            size="sm"
            onClick={() => {
              onManualSaveAuto();
              onShowToast(txt.savedToast);
            }}
          >
            {txt.saveNow}
          </PixelButton>
        </div>

        {/* 3 Manual Save Slots */}
        <div className="space-y-2">
          {slots.map(({ slotId, meta }, idx) => (
            <div
              key={slotId}
              data-testid={`save-slot-${slotId}`}
              className="pixel-card p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-11 h-11 rounded-md bg-[#f2e8ff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                  <PixelSprite
                    kind={meta ? 'pet' : 'ui'}
                    id={meta ? meta.petSpeciesId : 'save'}
                    size={34}
                    alt={slotId}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#352047]">
                    {lang === 'zh' ? `手动存档位 ${idx + 1}` : `Manual Slot ${idx + 1}`}
                  </div>
                  {meta ? (
                    <div className="text-[11px] text-[#5c4478] truncate">
                      {meta.petName} · Lv.{meta.playerLevel} · {meta.coins}G ·{' '}
                      {new Date(meta.savedAt).toLocaleTimeString()}
                    </div>
                  ) : (
                    <div className="text-[11px] text-[#8f7ba8]">
                      {lang === 'zh' ? '空存档位' : 'Empty Slot'}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <PixelButton
                  variant="gold"
                  size="xs"
                  data-testid={`save-to-${slotId}`}
                  onClick={() => {
                    saveToSlot(slotId, save);
                    refreshSlots();
                    onShowToast(txt.savedToast);
                  }}
                >
                  {lang === 'zh' ? '保存' : 'Save'}
                </PixelButton>
                <PixelButton
                  variant="blue"
                  size="xs"
                  disabled={!meta}
                  data-testid={`load-from-${slotId}`}
                  onClick={() => meta && setConfirmAction({ type: 'load', slotId })}
                >
                  {lang === 'zh' ? '读取' : 'Load'}
                </PixelButton>
                <PixelButton
                  variant="danger"
                  size="xs"
                  disabled={!meta}
                  onClick={() => meta && setConfirmAction({ type: 'delete', slotId })}
                >
                  {lang === 'zh' ? '清空' : 'Clear'}
                </PixelButton>
              </div>
            </div>
          ))}
        </div>

        {/* JSON Export / Import */}
        <div className="pixel-card p-3 space-y-2">
          <div className="flex flex-wrap gap-2">
            <PixelButton
              variant="cream"
              size="xs"
              onClick={() => {
                setBackupText(onExportSave());
                onShowToast(lang === 'zh' ? '已导出存档 JSON' : 'Exported save JSON');
              }}
            >
              {lang === 'zh' ? '导出 JSON 备份' : 'Export JSON'}
            </PixelButton>
            <PixelButton
              variant="purple"
              size="xs"
              disabled={!backupText.trim()}
              onClick={() => {
                const ok = onImportSave(backupText);
                onShowToast(
                  ok
                    ? lang === 'zh'
                      ? '存档导入成功！'
                      : 'Save restored!'
                    : lang === 'zh'
                    ? '存档格式无效'
                    : 'Invalid JSON'
                );
              }}
            >
              {lang === 'zh' ? '导入恢复' : 'Import JSON'}
            </PixelButton>
          </div>
          <textarea
            rows={2}
            value={backupText}
            onChange={(e) => setBackupText(e.target.value)}
            placeholder={lang === 'zh' ? '粘贴导出的 JSON 备份代码...' : 'Paste save JSON here...'}
            className="w-full p-2 rounded border-2 border-[#3a2449] bg-white text-[11px] font-mono"
          />
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction?.type === 'load'
            ? lang === 'zh'
              ? '确认读取存档'
              : 'Confirm Load'
            : lang === 'zh'
            ? '确认清空存档位'
            : 'Clear Save Slot'
        }
        message={
          confirmAction?.type === 'load'
            ? lang === 'zh'
              ? '读取该存档位将覆盖当前未保存进度，继续吗？'
              : 'Loading this slot will replace current session state. Continue?'
            : lang === 'zh'
            ? '确定要清空这个存档位吗？此操作无法撤销。'
            : 'Clear this save slot? This cannot be undone.'
        }
        confirmLabel={txt.confirm}
        cancelLabel={txt.cancel}
        danger={confirmAction?.type === 'delete'}
        onCancel={() => setConfirmAction(null)}
        onConfirm={() => {
          if (!confirmAction) return;
          if (confirmAction.type === 'load') {
            const loaded = loadFromSlot(confirmAction.slotId);
            if (loaded) {
              onLoadData(loaded);
              onShowToast(lang === 'zh' ? '已读取存档！' : 'Save loaded!');
              onClose();
            }
          } else {
            deleteSlot(confirmAction.slotId);
            refreshSlots();
          }
          setConfirmAction(null);
        }}
      />
    </ModalShell>
  );
};

/* === LANGUAGE SELECT MODAL === */
export const LanguageModal: React.FC<{
  language: Language;
  onSelect: (lang: Language) => void;
  onClose: () => void;
}> = ({ language, onSelect, onClose }) => {
  const txt = t(language);
  return (
    <ModalShell title={txt.languageSelect} icon="paw" onClose={onClose} maxWidthClass="max-w-xs">
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => {
            onSelect('en');
            onClose();
          }}
          className={`pixel-btn w-full py-2.5 px-4 text-sm font-bold flex items-center justify-between ${
            language === 'en' ? 'pixel-btn-gold' : 'pixel-btn-cream'
          }`}
        >
          <span>🇬🇧 English</span>
          {language === 'en' && <PixelSprite kind="ui" id="paw" size={16} alt="Selected" />}
        </button>
        <button
          type="button"
          onClick={() => {
            onSelect('zh');
            onClose();
          }}
          className={`pixel-btn w-full py-2.5 px-4 text-sm font-bold flex items-center justify-between ${
            language === 'zh' ? 'pixel-btn-gold' : 'pixel-btn-cream'
          }`}
        >
          <span>🇨🇳 简体中文</span>
          {language === 'zh' && <PixelSprite kind="ui" id="paw" size={16} alt="Selected" />}
        </button>
      </div>
    </ModalShell>
  );
};
