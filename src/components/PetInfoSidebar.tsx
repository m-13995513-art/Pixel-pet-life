import React from 'react';
import { X } from 'lucide-react';
import { PET_SPECIES_MAP } from '../data/pets';
import { getNextStageExp, getPetMood } from '../engine/petSimulation';
import { t } from '../i18n/translations';
import { Language, OwnedPet } from '../types/game';
import { PixelSprite } from './PixelSprite';
import {
  PetMoodBadge,
  PetPortrait,
  PixelButton,
  PixelProgressBar,
  RarityStars
} from './ui/PixelUI';

interface PetInfoSidebarProps {
  pet: OwnedPet;
  roomName?: string;
  language: Language;
  visible: boolean;
  onClose: () => void;
  onOpenPetsCollection: () => void;
  onOpenGrowth: () => void;
}

export const PetInfoSidebar: React.FC<PetInfoSidebarProps> = ({
  pet,
  roomName,
  language,
  visible,
  onClose,
  onOpenPetsCollection,
  onOpenGrowth
}) => {
  if (!visible) return null;

  const txt = t(language);
  const species = PET_SPECIES_MAP[pet.speciesId] || PET_SPECIES_MAP.cat_ragdoll;
  const nextExp = getNextStageExp(pet.stage);
  const mood = getPetMood(pet.needs);
  const petLv = Math.max(1, Math.floor(pet.growthExp / 30) + 1);

  const needRows = [
    { key: 'hunger', label: txt.hunger, val: pet.needs.hunger, color: 'from-[#ff964f] to-[#ffbe59]', icon: 'feed' },
    { key: 'happiness', label: txt.happiness, val: pet.needs.happiness, color: 'from-[#ffcb47] to-[#ffe678]', icon: 'play' },
    { key: 'cleanliness', label: txt.cleanliness, val: pet.needs.cleanliness, color: 'from-[#5eb8ff] to-[#94e0ff]', icon: 'clean' },
    { key: 'energy', label: txt.energy, val: pet.needs.energy, color: 'from-[#f5cf47] to-[#a8e86b]', icon: 'sleep' },
    { key: 'health', label: txt.health, val: pet.needs.health, color: 'from-[#5cd98a] to-[#8cf5b0]', icon: 'heart' }
  ];

  return (
    <aside
      data-testid="pet-info-sidebar"
      className="pointer-events-auto pixel-panel w-[264px] sm:w-[278px] overflow-hidden flex flex-col shrink-0 max-h-full"
    >
      {/* Purple Header Bar matching reference "宠物状态" */}
      <div className="bg-[#7d59a8] border-b-[3px] border-[#3a2449] px-3 py-2 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <PixelSprite kind="ui" id="paw" size={20} alt="Paw" />
          <h2 className="text-sm sm:text-base font-bold tracking-wide">{txt.petInfo}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={txt.close}
          className="lg:hidden p-1 rounded hover:bg-white/15"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-2.5 sm:p-3 overflow-y-auto pixel-scroll flex flex-col gap-2.5">
        {/* Top Portrait + Identity Card + Mood Pill */}
        <div className="flex gap-2.5 items-center">
          <button
            type="button"
            onClick={onOpenPetsCollection}
            title={txt.petCollection}
            className="hover:brightness-105 transition shrink-0 cursor-pointer"
          >
            <PetPortrait
              speciesId={pet.speciesId}
              name={pet.nickname}
              size={64}
              stage={pet.stage}
              language={language}
              className="w-[82px] h-[82px]"
            />
          </button>

          <div className="flex-1 min-w-0 space-y-0.5">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-base font-bold text-[#352047] truncate">{pet.nickname}</span>
                <span className="text-sm font-bold text-[#ff5989] shrink-0">{pet.gender}</span>
              </div>
              <span className="text-[11px] font-pixel font-bold text-[#7d59a8] shrink-0">
                Lv.{petLv}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <PetMoodBadge mood={mood} language={language} />
            </div>

            <RarityStars rarity={species.rarity} />

            <div className="text-[11px] font-bold text-[#5c4478] space-y-0.5 leading-tight">
              <div className="truncate">
                {txt.breed}: <span className="text-[#352047]">{species.breed[language]}</span>
              </div>
              <div>
                {txt.personality}:{' '}
                <span className="text-[#352047]">{txt.personalities[species.personality]}</span>
              </div>
              {roomName && (
                <div
                  data-testid="active-room-name"
                  className="text-[10px] font-bold text-[#7d59a8] truncate pt-0.5"
                >
                  🏠 {roomName}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Growth EXP Bar + Growth Modal shortcut */}
        <div className="bg-[#e8dbfa] border-2 border-[#3a2449] rounded-md px-2 py-1.5 space-y-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#4a3269]">
            <span>
              {txt.stage}: {txt.stages[pet.stage]}
            </span>
            <button
              type="button"
              onClick={onOpenGrowth}
              data-testid="open-growth-btn"
              className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#7d59a8] text-white hover:brightness-110 cursor-pointer"
            >
              {txt.petGrowth} →
            </button>
          </div>
          <PixelProgressBar
            value={pet.stage === 'adult' ? nextExp : pet.growthExp}
            max={nextExp}
            colorClass="from-[#8b5cf6] to-[#ec4899]"
            heightClass="h-4"
            showFraction
          />
        </div>

        {/* Friendship Row */}
        <div className="flex items-center gap-2 pt-0.5 border-t-2 border-[#dfd1f5]">
          <span className="text-xs font-bold text-[#4a3269] shrink-0">{txt.friendship}</span>
          <PixelSprite kind="ui" id="heart" size={16} alt="Heart" />
          <PixelProgressBar
            value={pet.needs.friendship}
            max={100}
            colorClass="from-[#ff70a8] to-[#ff4d88]"
            heightClass="h-4"
            showFraction
          />
        </div>

        {/* 5 Need Bars with 80/100 fractions matching reference */}
        <div className="flex flex-col gap-1.5 pt-0.5 border-t-2 border-[#dfd1f5]">
          {needRows.map((row) => {
            const val = Math.round(row.val);
            return (
              <div key={row.key} className="flex items-center gap-1.5">
                <PixelSprite kind="ui" id={row.icon} size={18} alt={row.label} />
                <span className="text-xs font-bold text-[#352047] w-9 shrink-0">{row.label}</span>
                <PixelProgressBar
                  value={val}
                  max={100}
                  colorClass={row.color}
                  heightClass="h-3.5"
                />
                <span
                  className="text-[11px] font-bold text-[#352047] tabular-nums w-11 text-right shrink-0"
                  data-testid={`need-${row.key}`}
                >
                  {val}/100
                </span>
              </div>
            );
          })}
        </div>

        <PixelButton variant="cream" size="xs" onClick={onOpenPetsCollection} className="w-full">
          <PixelSprite kind="ui" id="paw" size={14} alt="Switch Pet" />
          <span>{txt.petCollection}</span>
        </PixelButton>
      </div>
    </aside>
  );
};
