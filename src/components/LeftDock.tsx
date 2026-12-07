import React from 'react';
import { t } from '../i18n/translations';
import { Language } from '../types/game';
import { PixelSprite } from './PixelSprite';

interface LeftDockProps {
  language: Language;
  claimableQuests: number;
  claimableAchievements: number;
  activeEventId: string | null;
  onOpenQuests: () => void;
  onOpenAchievements: () => void;
  onOpenEvents: () => void;
}

export const LeftDock: React.FC<LeftDockProps> = ({
  language,
  claimableQuests,
  claimableAchievements,
  activeEventId,
  onOpenQuests,
  onOpenAchievements,
  onOpenEvents
}) => {
  const txt = t(language);

  return (
    <aside className="pointer-events-auto flex flex-col gap-2.5 pl-2.5 sm:pl-4 pt-3">
      <button
        type="button"
        onClick={onOpenQuests}
        className="pixel-btn pixel-panel-dark relative w-14 sm:w-16 py-1.5 flex flex-col items-center gap-0.5"
      >
        <PixelSprite kind="ui" id="quests" size={28} alt={txt.quests} />
        <span className="text-[11px] font-bold text-white leading-tight">{txt.quests}</span>
        {claimableQuests > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#ff4d79] border-2 border-[#251335] text-[10px] font-bold text-white flex items-center justify-center tabular-nums">
            {claimableQuests}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={onOpenAchievements}
        className="pixel-btn pixel-panel-dark relative w-14 sm:w-16 py-1.5 flex flex-col items-center gap-0.5"
      >
        <PixelSprite kind="ui" id="trophy" size={28} alt={txt.achievements} />
        <span className="text-[11px] font-bold text-white leading-tight">{txt.achievements}</span>
        {claimableAchievements > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#ffd84d] border-2 border-[#251335] text-[10px] font-bold text-[#352047] flex items-center justify-center tabular-nums">
            {claimableAchievements}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={onOpenEvents}
        className="pixel-btn pixel-panel-dark relative w-14 sm:w-16 py-1.5 flex flex-col items-center gap-0.5"
      >
        <PixelSprite kind="ui" id="gift" size={28} alt={txt.events} />
        <span className="text-[11px] font-bold text-white leading-tight">{txt.events}</span>
        {activeEventId && (
          <span className="absolute -top-1 -right-1 px-1 rounded bg-[#69c964] border border-[#251335] text-[9px] font-bold text-[#133818]">
            ON
          </span>
        )}
      </button>
    </aside>
  );
};
