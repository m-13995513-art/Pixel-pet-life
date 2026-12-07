import React from 'react';
import { Volume2, VolumeX, PanelRightOpen, PanelRightClose } from 'lucide-react';
import { getPlayerLevelThreshold } from '../engine/petSimulation';
import { Language } from '../types/game';
import { PixelSprite } from './PixelSprite';
import { CurrencyCounter } from './ui/PixelUI';

interface TopHudProps {
  playerName: string;
  playerLevel: number;
  playerExp: number;
  activePetSpeciesId?: string;
  roomName?: string;
  affection: number;
  coins: number;
  eventTokens: number;
  isNight: boolean;
  muted: boolean;
  language: Language;
  showPetSidebar: boolean;
  onToggleSidebar: () => void;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onOpenProfileTip: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  playerName,
  playerLevel,
  playerExp,
  activePetSpeciesId = 'cat_ragdoll',
  roomName,
  affection,
  coins,
  eventTokens,
  isNight,
  muted,
  language,
  showPetSidebar,
  onToggleSidebar,
  onToggleMute,
  onOpenSettings,
  onOpenProfileTip
}) => {
  const maxExp = getPlayerLevelThreshold(playerLevel);
  const expPct = Math.min(100, Math.round((playerExp / maxExp) * 100));

  const now = new Date();
  const weekdaysZh = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dateLabel =
    language === 'zh'
      ? `${weekdaysZh[now.getDay()]} ${now.getMonth() + 1}月${now.getDate()}日`
      : `${weekdaysEn[now.getDay()]} ${now.getMonth() + 1}/${now.getDate()}`;
  const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  return (
    <header className="pointer-events-none safe-pad-top flex items-start justify-between gap-1.5 sm:gap-2 px-2 sm:px-4 w-full">
      {/* Top-Left: Player Avatar + Lv + EXP */}
      <button
        type="button"
        onClick={onOpenProfileTip}
        aria-label="Player Profile"
        title={roomName}
        className="pointer-events-auto pixel-panel-dark flex items-center gap-2 px-2 py-1 sm:px-3 sm:py-1.5 text-left shrink-0 hover:brightness-105 transition cursor-pointer"
      >
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-md border-2 border-[#251335] bg-[#fce3f0] flex items-center justify-center overflow-hidden shrink-0">
          <PixelSprite kind="pet" id={activePetSpeciesId} size={36} alt="Avatar" />
        </div>
        <div className="min-w-[80px] sm:min-w-[116px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] sm:text-sm font-bold text-[#fff8ff] truncate max-w-[64px] sm:max-w-[80px]">
              {playerName}
            </span>
            <span className="text-[11px] sm:text-xs font-pixel font-bold text-[#ffd84d] tabular-nums">
              Lv.{playerLevel}
            </span>
          </div>
          <div className="mt-1 h-2.5 sm:h-3 w-full bg-[#2a173d] border border-[#1a0d29] rounded-sm overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-[#ff70a8] to-[#b87aff] transition-all duration-200"
              style={{ width: `${expPct}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-[8px] sm:text-[9px] font-bold text-white tabular-nums drop-shadow">
              {playerExp} / {maxExp}
            </span>
          </div>
        </div>
      </button>

      {/* Top-Center: Affection, Coins, Event Tokens, Mute, Settings */}
      <div className="pointer-events-auto flex items-center flex-wrap justify-end sm:justify-center gap-1 sm:gap-2">
        <CurrencyCounter
          kind="heart"
          value={Math.round(affection)}
          label={language === 'zh' ? '亲密度' : 'Affection'}
          testId="hud-affection"
        />
        <CurrencyCounter
          kind="coin"
          value={coins}
          label={language === 'zh' ? '金币' : 'Coins'}
          testId="hud-coins"
        />
        <div className="hidden sm:block">
          <CurrencyCounter
            kind="gem"
            value={eventTokens}
            label={language === 'zh' ? '星钻 / 活动徽章' : 'Event Gems'}
            testId="hud-tokens"
          />
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
          className="pixel-btn pixel-panel-dark p-1.5 sm:p-2 text-[#e8d9ff] min-h-[34px] min-w-[34px] flex items-center justify-center"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={language === 'zh' ? '设置' : 'Settings'}
          className="pixel-btn pixel-panel-dark p-1.5 sm:p-2 min-h-[34px] min-w-[34px] flex items-center justify-center"
        >
          <PixelSprite kind="ui" id="settings" size={18} alt="Settings" />
        </button>

        {/* Mobile/Tablet Pet Status Sidebar toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={language === 'zh' ? '切换宠物状态面板' : 'Toggle Pet Status'}
          className="pixel-btn pixel-panel-dark p-1.5 sm:p-2 lg:hidden text-[#ffe46b] min-h-[34px] min-w-[34px] flex items-center justify-center"
        >
          {showPetSidebar ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
        </button>
      </div>

      {/* Top-Right: Date & Time */}
      <div className="pointer-events-auto hidden md:flex items-center gap-2 pixel-panel px-2.5 py-1.5 shrink-0">
        <PixelSprite kind="ui" id={isNight ? 'moon' : 'sun'} size={24} alt="Weather" />
        <div className="leading-tight">
          <div className="text-[11px] font-bold text-[#6e5885] whitespace-nowrap">{dateLabel}</div>
          <div className="text-sm font-pixel font-bold text-[#352047] tabular-nums">{timeLabel}</div>
        </div>
      </div>
    </header>
  );
};
