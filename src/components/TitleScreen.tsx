import React, { useEffect, useRef, useState } from 'react';
import { FOOD_MAP } from '../data/foods';
import { createUniqueRoomForSpecies, getRoomBlueprintForSpecies } from '../data/petRooms';
import { PET_SPECIES_MAP } from '../data/pets';
import { CANVAS_H, CANVAS_W, createInitialRoomSimState, renderRoomCanvas } from '../engine/roomRenderer';
import { t } from '../i18n/translations';
import { Language, OwnedPet } from '../types/game';
import { PixelSprite } from './PixelSprite';
import { PixelButton, RarityStars } from './ui/PixelUI';

interface TitleScreenProps {
  hasExistingSave: boolean;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  onContinue: () => void;
  onStartNewGame: (starterSpeciesId: string, nickname: string) => void;
  onOpenSettingsFromTitle?: () => void;
}

type TitleView = 'menu' | 'welcome' | 'adoption';

const STARTERS = [
  { id: 'dog_corgi', defaultZh: '布丁', defaultEn: 'Milo' },
  { id: 'cat_ragdoll', defaultZh: '奶糖', defaultEn: 'Mochi' },
  { id: 'rabbit_lop', defaultZh: '垂耳棉花', defaultEn: 'Velvet' },
  { id: 'bear_honey', defaultZh: '蜂蜜布朗', defaultEn: 'Barnaby' },
  { id: 'rodent_hamster', defaultZh: '小仓包', defaultEn: 'Pipkin' },
  { id: 'aquatic_penguin', defaultZh: '企鹅波波', defaultEn: 'Pingu' }
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasExistingSave,
  language,
  onSelectLanguage,
  onContinue,
  onStartNewGame,
  onOpenSettingsFromTitle
}) => {
  const txt = t(language);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [view, setView] = useState<TitleView>('menu');
  const [showLangModal, setShowLangModal] = useState(false);
  const [selectedStarter, setSelectedStarter] = useState('dog_corgi');
  const [nickname, setNickname] = useState(language === 'zh' ? '布丁' : 'Milo');

  useEffect(() => {
    const entry = STARTERS.find((s) => s.id === selectedStarter);
    if (entry && (!nickname || nickname === entry.defaultZh || nickname === entry.defaultEn)) {
      setNickname(language === 'zh' ? entry.defaultZh : entry.defaultEn);
    }
  }, [language, selectedStarter, nickname]);

  // Keyboard start handshake (Enter / Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showLangModal) {
        if (e.key === 'Escape') setShowLangModal(false);
        return;
      }
      if (view !== 'menu') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (hasExistingSave) {
          onContinue();
        } else {
          setView('welcome');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasExistingSave, onContinue, view, showLangModal]);

  // Live animated background diorama
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previewRoom = createUniqueRoomForSpecies(selectedStarter, 'title_preview', nickname || undefined);
    const sim = createInitialRoomSimState();
    sim.animState = 'happy';
    const previewPet: OwnedPet = {
      uid: 'title_preview',
      speciesId: selectedStarter,
      nickname: nickname || 'Milo',
      gender: '♀',
      stage: 'baby',
      growthExp: 0,
      needs: { hunger: 90, happiness: 95, cleanliness: 95, energy: 90, health: 100, friendship: 92 },
      equipped: {},
      adoptedAt: Date.now(),
      totalInteractions: 0,
      favoriteMemoryCount: 0
    };

    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const sec = (now - start) / 1000;
      sim.petX = 240 + Math.sin(sec * 0.7) * 28;
      sim.facingRight = Math.cos(sec * 0.7) >= 0;
      sim.animState = Math.abs(Math.cos(sec * 0.7)) > 0.35 ? 'walk' : 'happy';
      renderRoomCanvas(ctx, {
        themeId: previewRoom.themeId,
        wallpaperThemeId: previewRoom.wallpaperThemeId,
        floorThemeId: previewRoom.floorThemeId,
        lightingPreset: 'bright',
        layout: previewRoom.layout,
        activePet: previewPet,
        secondaryPets: [],
        sim,
        timeSec: sec,
        isNight: false,
        editMode: false,
        selectedUid: null,
        hoverGrid: null,
        activeEventId: null
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [selectedStarter, nickname]);

  const handleStarterSelect = (id: string) => {
    setSelectedStarter(id);
    const entry = STARTERS.find((s) => s.id === id);
    if (entry) {
      setNickname(language === 'zh' ? entry.defaultZh : entry.defaultEn);
    }
  };

  const starterSpecies = PET_SPECIES_MAP[selectedStarter] || PET_SPECIES_MAP.dog_corgi;
  const starterBlueprint = getRoomBlueprintForSpecies(starterSpecies.id);
  const favFoodNames = starterSpecies.favoriteFoods
    .map((id) => FOOD_MAP[id]?.name[language])
    .filter(Boolean)
    .slice(0, 2)
    .join(' · ');

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#241436] safe-pad-top safe-pad-bottom">
      {/* Animated cozy pixel room diorama backdrop */}
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        className="absolute inset-0 w-full h-full object-cover pixelated opacity-80"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(45, 24, 69, 0.2) 0%, rgba(28, 14, 46, 0.8) 78%)'
        }}
      />

      {/* Top-right Language Select trigger */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2">
        <PixelButton
          variant="cream"
          size="sm"
          onClick={() => setShowLangModal(true)}
          data-testid="title-language-btn"
        >
          <span>{language === 'zh' ? '🇨🇳 简体中文' : '🇬🇧 English'}</span>
        </PixelButton>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center max-w-xl w-full px-4 text-center">
        {/* Stacked Cloud + Rainbow + Peeking Pet Emblem matching Reference */}
        <div className="mb-3 select-none relative flex flex-col items-center">
          <div className="-mb-3 z-10 flex items-center gap-2">
            <PixelSprite kind="pet" id={selectedStarter} size={56} alt="Mascot" />
          </div>
          <svg
            viewBox="0 0 460 132"
            className="w-[310px] sm:w-[420px] h-auto drop-shadow-[0_6px_0_rgba(29,14,48,0.88)]"
            aria-label="PIXEL PET LIFE"
          >
            {/* Rainbow & cloud backdrop */}
            <path
              d="M78 78 A 152 68 0 0 1 382 78"
              fill="none"
              stroke="#ff85b3"
              strokeWidth="12"
            />
            <path
              d="M94 78 A 136 58 0 0 1 366 78"
              fill="none"
              stroke="#ffd84d"
              strokeWidth="10"
            />
            <path
              d="M110 78 A 120 48 0 0 1 350 78"
              fill="none"
              stroke="#7be072"
              strokeWidth="8"
            />
            {/* Cozy cloud base */}
            <rect x="28" y="34" width="404" height="84" rx="28" fill="#fffaf5" stroke="#241236" strokeWidth="6" />
            <rect x="44" y="42" width="372" height="68" rx="20" fill="#efe3ff" />
            {/* Corner pixel stars & paw */}
            <rect x="42" y="54" width="10" height="10" fill="#ffd84d" />
            <rect x="408" y="54" width="10" height="10" fill="#57c7ff" />
            <rect x="48" y="88" width="8" height="8" fill="#ff70a8" />
            <rect x="404" y="88" width="8" height="8" fill="#ff70a8" />
            {/* Top word: PIXEL */}
            <text
              x="230"
              y="66"
              textAnchor="middle"
              fill="#ffe45e"
              stroke="#241236"
              strokeWidth="7"
              paintOrder="stroke fill"
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: '36px',
                fontWeight: 700,
                letterSpacing: '3px'
              }}
            >
              PIXEL
            </text>
            {/* Bottom word: PET LIFE */}
            <text
              x="230"
              y="104"
              textAnchor="middle"
              fill="#ff75a8"
              stroke="#241236"
              strokeWidth="7"
              paintOrder="stroke fill"
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: '30px',
                fontWeight: 700,
                letterSpacing: '2px'
              }}
            >
              PET LIFE
            </text>
          </svg>
        </div>

        {/* SCREEN 1: MAIN MENU */}
        {view === 'menu' && (
          <div className="flex flex-col items-center gap-2.5 w-full max-w-xs" data-testid="main-menu">
            {hasExistingSave ? (
              <>
                <PixelButton
                  variant="gold"
                  size="lg"
                  data-start="true"
                  onClick={onContinue}
                  className="w-full tracking-wide"
                >
                  {txt.continueGame}
                </PixelButton>
                <PixelButton
                  variant="pink"
                  size="md"
                  onClick={() => setView('welcome')}
                  className="w-full"
                >
                  {txt.startNewGame}
                </PixelButton>
              </>
            ) : (
              <PixelButton
                variant="gold"
                size="lg"
                data-start="true"
                onClick={() => setView('welcome')}
                className="w-full tracking-wide"
              >
                {txt.startNewGame}
              </PixelButton>
            )}

            <div className="grid grid-cols-2 gap-2 w-full">
              <PixelButton
                variant="blue"
                size="sm"
                onClick={() => setShowLangModal(true)}
              >
                {txt.languageSelect}
              </PixelButton>
              <PixelButton
                variant="cream"
                size="sm"
                onClick={() => {
                  if (onOpenSettingsFromTitle) onOpenSettingsFromTitle();
                  else setView('welcome');
                }}
              >
                {onOpenSettingsFromTitle ? txt.settings : txt.newGuide}
              </PixelButton>
            </div>
          </div>
        )}

        {/* SCREEN 2: NEW PLAYER WELCOME */}
        {view === 'welcome' && (
          <div
            data-testid="welcome-screen"
            className="pixel-panel p-4 sm:p-5 w-full max-w-md text-center space-y-3"
          >
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#f2e8ff] border-2 border-[#3a2449] rounded-lg p-3">
              <div className="w-20 h-20 rounded-xl bg-[#ffe6f2] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                <PixelSprite kind="pet" id={selectedStarter} size={64} alt="Cozy Companion" />
              </div>
              <div className="flex-1 bg-white border-2 border-[#3a2449] rounded-lg p-2.5 text-left relative">
                <h2 className="text-sm sm:text-base font-bold text-[#352047]">
                  {txt.welcomeHeadline}
                </h2>
                <p className="text-xs text-[#5c4478] mt-1 leading-relaxed">
                  {txt.welcomeSub}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <PixelButton variant="blue" size="md" onClick={() => setView('menu')}>
                {txt.close}
              </PixelButton>
              <PixelButton
                variant="pink"
                size="md"
                onClick={() => setView('adoption')}
                className="flex-1"
                data-testid="welcome-start-adventure"
              >
                <PixelSprite kind="ui" id="paw" size={18} alt="Paw" />
                <span>{txt.startAdventure}</span>
              </PixelButton>
            </div>
          </div>
        )}

        {/* SCREEN 3: PET ADOPTION */}
        {view === 'adoption' && (
          <div
            data-testid="adoption-screen"
            className="pixel-panel p-4 sm:p-5 w-full max-w-lg text-left space-y-3"
          >
            <h2 className="text-base sm:text-lg font-bold text-[#352047] text-center">
              {txt.chooseStarter}
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STARTERS.map((s) => {
                const sp = PET_SPECIES_MAP[s.id];
                const active = selectedStarter === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    data-starter-id={s.id}
                    onClick={() => handleStarterSelect(s.id)}
                    className={`pixel-card p-1.5 flex flex-col items-center gap-1 transition cursor-pointer ${
                      active ? 'ring-3 ring-[#ffd44d] bg-[#fff3d6] -translate-y-0.5' : ''
                    }`}
                  >
                    <PixelSprite kind="pet" id={s.id} size={42} alt={sp.name[language]} />
                    <span className="text-[10px] font-bold text-[#352047] truncate w-full text-center">
                      {sp.name[language]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Starter Inspector */}
            <div className="pixel-card p-2.5 bg-[#fff9ff] flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-[#f2e8ff] border-2 border-[#3a2449] flex items-center justify-center shrink-0">
                <PixelSprite kind="pet" id={starterSpecies.id} size={48} alt={starterSpecies.name[language]} />
              </div>
              <div className="flex-1 min-w-0 text-xs space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#352047]">{starterSpecies.breed[language]}</span>
                  <RarityStars rarity={starterSpecies.rarity} />
                  <span className="text-[11px] font-bold text-[#7d59a8]">
                    {txt.personalities[starterSpecies.personality]}
                  </span>
                </div>
                <p className="text-[11px] text-[#5c4478] line-clamp-2">
                  {starterSpecies.description[language]}
                </p>
                <div className="text-[10px] font-bold text-[#7d59a8] truncate">
                  🏠 {starterBlueprint.roomName[language]}
                </div>
                {favFoodNames && (
                  <div className="text-[10px] font-bold text-[#3d8f44]">
                    {txt.likes}: {favFoodNames}
                  </div>
                )}
              </div>
            </div>

            <label className="block text-xs font-bold text-[#5c3d85]">
              {txt.petNameLabel}
              <input
                type="text"
                maxLength={14}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-lg border-2 border-[#3a2449] bg-white text-sm font-bold text-[#352047]"
              />
            </label>

            <div className="flex gap-2">
              <PixelButton variant="blue" size="md" onClick={() => setView('welcome')}>
                {txt.close}
              </PixelButton>
              <PixelButton
                variant="gold"
                size="md"
                data-start="true"
                onClick={() => onStartNewGame(selectedStarter, nickname.trim() || 'Milo')}
                className="flex-1"
              >
                {txt.enterRoom}
              </PixelButton>
            </div>
          </div>
        )}
      </div>

      {/* SCREEN 24 SUB-VIEW: LANGUAGE SELECT MODAL */}
      {showLangModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#180a26]/70"
          role="dialog"
          aria-modal="true"
          aria-label={txt.languageSelect}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowLangModal(false);
          }}
        >
          <div className="pixel-panel w-full max-w-xs overflow-hidden">
            <div className="bg-[#7d59a8] border-b-[3px] border-[#3a2449] px-3.5 py-2 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <PixelSprite kind="ui" id="paw" size={18} alt="Language" />
                <h2 className="text-sm font-bold">{txt.languageSelect}</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowLangModal(false)}
                className="text-sm font-bold hover:text-[#ffe46b]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-2.5">
              <button
                type="button"
                data-lang="en"
                onClick={() => {
                  onSelectLanguage('en');
                  setShowLangModal(false);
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
                data-lang="zh"
                onClick={() => {
                  onSelectLanguage('zh');
                  setShowLangModal(false);
                }}
                className={`pixel-btn w-full py-2.5 px-4 text-sm font-bold flex items-center justify-between ${
                  language === 'zh' ? 'pixel-btn-gold' : 'pixel-btn-cream'
                }`}
              >
                <span>🇨🇳 简体中文</span>
                {language === 'zh' && <PixelSprite kind="ui" id="paw" size={16} alt="Selected" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single flat control hint line */}
      <div className="absolute bottom-3 inset-x-4 text-center z-10 pointer-events-none">
        <p className="text-[11px] sm:text-xs text-[#e8d9ff] font-medium tracking-wide drop-shadow">
          {txt.controlHint}
        </p>
      </div>
    </div>
  );
};
