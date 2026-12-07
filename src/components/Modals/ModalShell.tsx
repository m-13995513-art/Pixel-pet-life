import React from 'react';
import { X } from 'lucide-react';
import { PixelSprite } from '../PixelSprite';

interface ModalShellProps {
  title: string;
  icon?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  headerRight?: React.ReactNode;
}

export const ModalShell: React.FC<ModalShellProps> = ({
  title,
  icon = 'paw',
  onClose,
  children,
  maxWidthClass = 'max-w-3xl',
  headerRight
}) => {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-[#1d0e2e]/60"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`pixel-panel w-full ${maxWidthClass} max-h-[88vh] flex flex-col overflow-hidden`}
      >
        <div className="bg-[#7d59a8] border-b-[3px] border-[#3a2449] px-3.5 py-2.5 flex items-center justify-between gap-2 text-white shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PixelSprite kind="ui" id={icon} size={22} alt={title} />
            <h2 className="text-sm sm:text-base font-bold truncate">{title}</h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {headerRight}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="pixel-btn bg-[#5c3d85] text-white p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="p-3 sm:p-4 overflow-y-auto pixel-scroll flex-1">{children}</div>
      </div>
    </div>
  );
};
