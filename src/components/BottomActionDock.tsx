import React from 'react';
import { t } from '../i18n/translations';
import { ActiveModal, Language } from '../types/game';
import { PixelSprite } from './PixelSprite';

type DockAction = Exclude<ActiveModal, null> | 'sleep';

interface BottomActionDockProps {
  language: Language;
  activeModal: ActiveModal;
  decorateMode: boolean;
  onSelectAction: (action: DockAction) => void;
}

export const BottomActionDock: React.FC<BottomActionDockProps> = ({
  language,
  activeModal,
  decorateMode,
  onSelectAction
}) => {
  const txt = t(language);

  const actions: { id: DockAction; label: string; icon: string }[] = [
    { id: 'feed', label: txt.feed, icon: 'feed' },
    { id: 'clean', label: txt.clean, icon: 'clean' },
    { id: 'play', label: txt.play, icon: 'play' },
    { id: 'sleep', label: txt.sleep, icon: 'sleep' },
    { id: 'fashion', label: txt.fashion, icon: 'fashion' },
    { id: 'decorate', label: txt.decorate, icon: 'decorate' },
    { id: 'inventory', label: txt.inventory, icon: 'bag' },
    { id: 'shop', label: txt.shop, icon: 'shop' },
    { id: 'more', label: txt.more, icon: 'more' }
  ];

  return (
    <nav
      aria-label="Primary Pet Actions"
      className="pointer-events-auto safe-pad-bottom flex items-center justify-center gap-1 sm:gap-2 flex-wrap px-1"
    >
      {actions.map((act) => {
        const isActive =
          activeModal === act.id || (act.id === 'decorate' && decorateMode);
        return (
          <button
            key={act.id}
            type="button"
            data-action={act.id}
            onClick={() => onSelectAction(act.id)}
            className={`pixel-btn w-[56px] sm:w-[66px] py-1.5 min-h-[54px] flex flex-col items-center justify-center gap-0.5 ${
              isActive
                ? 'bg-[#ffe67a] text-[#3f2205] -translate-y-1'
                : 'bg-[#63448f] text-white hover:bg-[#7351a3]'
            }`}
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#f5ecff] border-2 border-[#3a2449] flex items-center justify-center">
              <PixelSprite kind="ui" id={act.icon} size={24} alt={act.label} />
            </div>
            <span className="text-[10px] sm:text-[11px] font-bold leading-tight whitespace-nowrap">
              {act.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
