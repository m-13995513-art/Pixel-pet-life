import React, { useEffect } from 'react';
import { t } from '../../i18n/translations';
import { GrowthStage, Language, PetMood, PetRarity, RewardToastData } from '../../types/game';
import { PixelSprite } from '../PixelSprite';

/* === PIXEL BUTTON === */
export type PixelButtonVariant =
  | 'gold'
  | 'green'
  | 'purple'
  | 'cream'
  | 'blue'
  | 'pink'
  | 'danger';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const VARIANT_CLASSES: Record<PixelButtonVariant, string> = {
  gold: 'pixel-btn-gold',
  green: 'pixel-btn-green',
  purple: 'pixel-btn-purple',
  cream: 'pixel-btn-cream',
  blue: 'pixel-btn-blue',
  pink: 'pixel-btn-pink',
  danger: 'pixel-btn-danger'
};

const SIZE_CLASSES: Record<NonNullable<PixelButtonProps['size']>, string> = {
  xs: 'px-2 py-1 text-[11px] min-h-[30px]',
  sm: 'px-3 py-1.5 text-xs min-h-[34px]',
  md: 'px-4 py-2 text-xs sm:text-sm min-h-[40px]',
  lg: 'px-5 py-3 text-sm sm:text-base min-h-[46px]'
};

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'cream',
  size = 'sm',
  className = '',
  children,
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={`pixel-btn font-bold inline-flex items-center justify-center gap-1.5 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

/* === PIXEL PANEL === */
interface PixelPanelProps {
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const PixelPanel: React.FC<PixelPanelProps> = ({
  dark = false,
  className = '',
  children
}) => (
  <div className={`${dark ? 'pixel-panel-dark' : 'pixel-panel'} ${className}`}>
    {children}
  </div>
);

/* === PIXEL TABS === */
export interface PixelTabItem<T extends string> {
  id: T;
  label: string;
  badge?: number | string;
}

interface PixelTabsProps<T extends string> {
  tabs: PixelTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  tone?: 'gold' | 'purple';
  className?: string;
}

export function PixelTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  tone = 'gold',
  className = ''
}: PixelTabsProps<T>) {
  return (
    <div role="tablist" className={`flex flex-wrap gap-1.5 ${className}`}>
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        const activeStyle =
          tone === 'purple'
            ? 'bg-[#7d59a8] text-white'
            : 'bg-[#ffd84d] text-[#352047]';
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`px-2.5 py-1.5 min-h-[34px] rounded-md border-2 border-[#3a2449] text-xs font-bold whitespace-nowrap transition inline-flex items-center gap-1 cursor-pointer ${
              active
                ? `${activeStyle} shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]`
                : 'bg-white text-[#5c4478] hover:bg-[#f6efff]'
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="px-1 rounded bg-[#3a2449]/15 text-[10px] tabular-nums">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* === RARITY STARS === */
const RARITY_STAR_COUNT: Record<PetRarity, number> = {
  common: 2,
  uncommon: 3,
  rare: 4,
  epic: 5,
  legendary: 5
};

export const RarityStars: React.FC<{ rarity: PetRarity; max?: number; className?: string }> = ({
  rarity,
  max = 5,
  className = ''
}) => {
  const count = RARITY_STAR_COUNT[rarity];
  return (
    <div
      className={`inline-flex items-center gap-0.5 leading-none ${className}`}
      aria-label={`Rarity ${count} of ${max}`}
    >
      {Array.from({ length: max }).map((_, idx) => (
        <span
          key={idx}
          className={`text-sm ${idx < count ? 'text-[#ffbe2e]' : 'text-[#cbbbe3]'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

/* === CURRENCY COUNTER === */
interface CurrencyCounterProps {
  kind: 'coin' | 'gem' | 'heart';
  value: number;
  label?: string;
  testId?: string;
  dark?: boolean;
}

export const CurrencyCounter: React.FC<CurrencyCounterProps> = ({
  kind,
  value,
  label,
  testId,
  dark = true
}) => {
  const textColor =
    kind === 'coin'
      ? dark
        ? 'text-[#ffe46b]'
        : 'text-[#a36100]'
      : kind === 'gem'
      ? dark
        ? 'text-[#8ee3ff]'
        : 'text-[#1c64b0]'
      : dark
      ? 'text-white'
      : 'text-[#c9285a]';

  return (
    <div
      title={label}
      className={`${
        dark ? 'pixel-panel-dark' : 'pixel-card'
      } flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5`}
    >
      <PixelSprite kind="ui" id={kind} size={18} alt={label || kind} />
      <span
        data-testid={testId}
        className={`text-xs sm:text-sm font-bold tabular-nums ${textColor}`}
      >
        {value.toLocaleString()}
      </span>
    </div>
  );
};

/* === PROGRESS BAR === */
interface PixelProgressBarProps {
  value: number;
  max?: number;
  colorClass?: string;
  showFraction?: boolean;
  heightClass?: string;
}

export const PixelProgressBar: React.FC<PixelProgressBarProps> = ({
  value,
  max = 100,
  colorClass = 'from-[#ff964f] to-[#ffbe59]',
  showFraction = false,
  heightClass = 'h-3.5'
}) => {
  const pct = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div
      className={`${heightClass} bg-[#e2d6f5] border-2 border-[#3a2449] rounded-sm overflow-hidden relative flex-1`}
    >
      <div
        className={`h-full bg-gradient-to-r ${colorClass} transition-all duration-200`}
        style={{ width: `${pct}%` }}
      />
      {showFraction && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#251335] tabular-nums">
          {Math.round(value)}/{max}
        </span>
      )}
    </div>
  );
};

/* === PET PORTRAIT === */
interface PetPortraitProps {
  speciesId: string;
  name: string;
  size?: number;
  stage?: GrowthStage;
  language?: Language;
  locked?: boolean;
  className?: string;
}

export const PetPortrait: React.FC<PetPortraitProps> = ({
  speciesId,
  name,
  size = 64,
  stage,
  language = 'zh',
  locked = false,
  className = ''
}) => {
  const txt = t(language);
  return (
    <div
      className={`relative pixel-card bg-[#fff2fb] flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className={locked ? 'brightness-0 opacity-25' : ''}>
        <PixelSprite kind="pet" id={speciesId} size={size} alt={locked ? 'Locked' : name} />
      </div>
      {locked && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#4a3269]/20">
          <PixelSprite kind="ui" id="lock" size={24} alt="Locked" />
        </div>
      )}
      {stage && !locked && (
        <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-[#7d59a8] text-white text-[9px] font-bold">
          {txt.stages[stage]}
        </span>
      )}
    </div>
  );
};

/* === PET MOOD BADGE === */
const MOOD_STYLES: Record<
  PetMood,
  { bg: string; text: string; face: string }
> = {
  super_happy: { bg: 'bg-[#dcfce7] border-[#22a34a]', text: 'text-[#166534]', face: '^▽^' },
  happy: { bg: 'bg-[#e6ffda] border-[#42ad49]', text: 'text-[#1d5e24]', face: '•‿•' },
  sleepy: { bg: 'bg-[#e5edff] border-[#4d7ce6]', text: 'text-[#1f3b80]', face: '-.-' },
  hungry: { bg: 'bg-[#ffedd5] border-[#ea580c]', text: 'text-[#9a3412]', face: '•o•' },
  dirty: { bg: 'bg-[#e0f2fe] border-[#0284c7]', text: 'text-[#075985]', face: '~_~' },
  sad: { bg: 'bg-[#ffe4e6] border-[#e11d48]', text: 'text-[#9f1239]', face: 'T_T' }
};

export const PetMoodBadge: React.FC<{ mood: PetMood; language: Language }> = ({
  mood,
  language
}) => {
  const txt = t(language);
  const st = MOOD_STYLES[mood];
  return (
    <span
      data-testid="pet-mood-badge"
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 text-[11px] font-bold ${st.bg} ${st.text}`}
    >
      <span className="font-mono text-[10px]">{st.face}</span>
      <span>{txt.moods[mood]}</span>
    </span>
  );
};

/* === PIXEL SLOT CARD === */
interface PixelSlotCardProps {
  selected?: boolean;
  locked?: boolean;
  badge?: string | number;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

export const PixelSlotCard: React.FC<PixelSlotCardProps> = ({
  selected = false,
  locked = false,
  badge,
  onClick,
  className = '',
  children
}) => {
  const baseClass = `pixel-card p-2 relative flex flex-col items-center gap-1 transition ${
    selected ? 'ring-3 ring-[#ffd44d] bg-[#fff5db]' : ''
  } ${locked ? 'bg-[#ede4f9] opacity-80' : ''} ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${baseClass} cursor-pointer`}>
        {children}
        {badge !== undefined && (
          <span className="absolute top-1 right-1 px-1 rounded bg-[#3a2449] text-white text-[9px] font-bold tabular-nums">
            {badge}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className={baseClass}>
      {children}
      {badge !== undefined && (
        <span className="absolute top-1 right-1 px-1 rounded bg-[#3a2449] text-white text-[9px] font-bold tabular-nums">
          {badge}
        </span>
      )}
    </div>
  );
};

/* === PIXEL TOOLTIP === */
export const PixelTooltip: React.FC<{ text: string; children: React.ReactNode }> = ({
  text,
  children
}) => (
  <span className="relative group inline-flex">
    {children}
    <span
      role="tooltip"
      className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-50 px-2 py-1 rounded border-2 border-[#251335] bg-[#352047] text-white text-[10px] font-bold whitespace-nowrap shadow"
    >
      {text}
    </span>
  </span>
);

/* === EMPTY STATE === */
export const EmptyState: React.FC<{
  icon?: string;
  message: string;
  ctaLabel?: string;
  onCta?: () => void;
}> = ({ icon = 'quests', message, ctaLabel, onCta }) => (
  <div className="pixel-card p-6 text-center flex flex-col items-center gap-3">
    <div className="w-12 h-12 rounded-lg bg-[#f2e8ff] border-2 border-[#3a2449] flex items-center justify-center">
      <PixelSprite kind="ui" id={icon} size={30} alt="Empty" />
    </div>
    <p className="text-xs sm:text-sm font-bold text-[#6e5885] max-w-xs">{message}</p>
    {ctaLabel && onCta && (
      <PixelButton variant="gold" size="sm" onClick={onCta}>
        {ctaLabel}
      </PixelButton>
    )}
  </div>
);

/* === CONFIRMATION DIALOG (OK / Cancel matching pixel UI kit) === */
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel = 'OK',
  cancelLabel = 'Cancel',
  danger = false,
  onConfirm,
  onCancel
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#180a26]/70"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="pixel-panel w-full max-w-sm overflow-hidden">
        <div className="bg-[#7d59a8] border-b-[3px] border-[#3a2449] px-3.5 py-2 flex items-center gap-2 text-white">
          <PixelSprite kind="ui" id="paw" size={18} alt="Confirm" />
          <h3 className="text-sm font-bold">{title}</h3>
        </div>
        <div className="p-4 text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold text-[#352047] leading-relaxed">{message}</p>
          <div className="flex items-center justify-center gap-3">
            <PixelButton
              variant="blue"
              size="md"
              onClick={onCancel}
              className="flex-1"
              data-testid="confirm-cancel"
            >
              {cancelLabel}
            </PixelButton>
            <PixelButton
              variant={danger ? 'danger' : 'pink'}
              size="md"
              onClick={onConfirm}
              className="flex-1"
              data-testid="confirm-ok"
            >
              {confirmLabel}
            </PixelButton>
          </div>
        </div>
      </div>
    </div>
  );
};

/* === REWARD NOTIFICATION BANNER === */
export const RewardBanner: React.FC<{
  reward: RewardToastData | null;
  onDismiss: () => void;
}> = ({ reward, onDismiss }) => {
  if (!reward) return null;

  return (
    <div
      role="status"
      data-testid="reward-banner"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-[65] pixel-panel px-4 py-2.5 bg-[#fff8dc] flex items-center gap-3 max-w-md w-[calc(100%-2rem)] sm:w-auto"
    >
      <div className="w-10 h-10 rounded-lg bg-[#ffe478] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
        <PixelSprite kind="ui" id={reward.icon || 'star'} size={26} alt="Reward" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs sm:text-sm font-bold text-[#352047] truncate">{reward.title}</div>
        {reward.subtitle && (
          <div className="text-[11px] font-bold text-[#6e5885] truncate">{reward.subtitle}</div>
        )}
        <div className="flex items-center gap-2.5 mt-0.5 flex-wrap">
          {reward.coins ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#b87010] tabular-nums">
              <PixelSprite kind="ui" id="coin" size={14} alt="Coins" />+{reward.coins}
            </span>
          ) : null}
          {reward.gems ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1c64b0] tabular-nums">
              <PixelSprite kind="ui" id="gem" size={14} alt="Gems" />+{reward.gems}
            </span>
          ) : null}
          {reward.exp ? (
            <span className="text-xs font-bold text-[#7d59a8] tabular-nums">
              +{reward.exp} EXP
            </span>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="text-xs font-bold text-[#6e5885] hover:text-[#352047] px-1"
      >
        ✕
      </button>
    </div>
  );
};

/* === LOADING SCREEN === */
export const LoadingScreen: React.FC<{
  speciesId?: string;
  message: string;
}> = ({ speciesId = 'cat_ragdoll', message }) => (
  <div
    data-testid="loading-screen"
    className="fixed inset-0 z-[80] bg-[#241436] flex flex-col items-center justify-center p-6 text-center gap-4"
  >
    <div className="pixel-panel p-6 flex flex-col items-center gap-3 max-w-xs w-full">
      <div className="animate-bounce">
        <PixelSprite kind="pet" id={speciesId} size={72} alt="Loading Pet" />
      </div>
      <div className="text-sm font-bold text-[#352047]">{message}</div>
      <div className="w-full h-3.5 bg-[#e2d6f5] border-2 border-[#3a2449] rounded-sm overflow-hidden">
        <div className="h-full w-3/4 bg-gradient-to-r from-[#ff85b3] via-[#ffd84d] to-[#69c964] animate-pulse" />
      </div>
    </div>
  </div>
);
