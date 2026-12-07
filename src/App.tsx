import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArcadeHubModal } from './components/Arcade/ArcadeHubModal';
import { BottomActionDock } from './components/BottomActionDock';
import { LeftDock } from './components/LeftDock';
import { CleanModal, FeedModal, PlayModal } from './components/Modals/CareModals';
import { DecorateDrawer } from './components/Modals/DecorateDrawer';
import { FashionModal } from './components/Modals/FashionModal';
import {
  LanguageModal,
  PetGrowthModal,
  PhotoModeModal,
  SaveLoadModal
} from './components/Modals/GrowthAndPhotoModals';
import {
  CollectionBookModal,
  InventoryModal,
  MoreMenuModal,
  PetCollectionModal
} from './components/Modals/InventoryAndCollectionModals';
import {
  EventsModal,
  MemoryAlbumModal,
  QuestsAchievementsModal,
  SettingsModal
} from './components/Modals/QuestsAndEventsModals';
import { ShopModal } from './components/Modals/ShopModal';
import { PetInfoSidebar } from './components/PetInfoSidebar';
import { PixelSprite } from './components/PixelSprite';
import { TitleScreen } from './components/TitleScreen';
import { TopHud } from './components/TopHud';
import {
  ConfirmDialog,
  LoadingScreen,
  PixelButton,
  RewardBanner
} from './components/ui/PixelUI';
import { CLOTHING_MAP } from './data/fashion';
import { FOOD_MAP } from './data/foods';
import { FURNITURE_MAP, ROOM_THEMES, TOY_MAP } from './data/furniture';
import { createUniqueRoomForSpecies, getRoomBgmMotif } from './data/petRooms';
import { PET_SPECIES_MAP } from './data/pets';
import { ACHIEVEMENT_DEFS, QUEST_DEFS } from './data/questsAndAchievements';
import { soundEngine } from './engine/audio';
import {
  addPetGrowthExp,
  addPlayerExp,
  applyNeedsTick,
  applySafeOfflineProgression,
  canPlaceFurniture,
  clampNeed,
  countClaimableAchievements,
  countClaimableQuests,
  evaluateNewAchievements,
  getClaimableAchievements,
  getClaimableQuests,
  isFavoriteFood,
  isFavoriteToy,
  refreshDailyAndWeeklyQuests
} from './engine/petSimulation';
import {
  CANVAS_H,
  CANVAS_W,
  FLOOR_TOP_Y,
  RoomSimState,
  createInitialRoomSimState,
  gridToScreen,
  renderRoomCanvas,
  screenToGrid,
  spawnParticles
} from './engine/roomRenderer';
import {
  adoptPetWithUniqueRoom,
  createNewSaveData,
  getActivePetRoom,
  loadFromLocalStorage,
  migrateSaveData,
  saveToLocalStorage,
  switchActivePetRoom,
  syncActivePetRoomToSave
} from './engine/saveSystem';
import { t } from './i18n/translations';
import {
  ActiveModal,
  MiniGameId,
  OwnedPet,
  PetAnimState,
  PlacedFurniture,
  RewardToastData,
  RoomLightingPreset,
  SaveData
} from './types/game';

type ShellState = 'title' | 'playing' | 'paused';

export default function App() {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const existingSave = useMemo(() => loadFromLocalStorage(), []);
  const [shellState, setShellState] = useState<ShellState>(autostart ? 'playing' : 'title');
  const [isLoadingTransition, setIsLoadingTransition] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);
  const [save, setSave] = useState<SaveData>(() => {
    const loaded = existingSave || createNewSaveData();
    return refreshDailyAndWeeklyQuests(loaded);
  });

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [questsTab, setQuestsTab] = useState<'quests' | 'achievements'>('quests');
  const [decorateMode, setDecorateMode] = useState(false);
  const [selectedPlacementId, setSelectedPlacementId] = useState<string | null>(null);
  const [selectedPlacedUid, setSelectedPlacedUid] = useState<string | null>(null);
  const [confirmCancelDecor, setConfirmCancelDecor] = useState(false);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState('');
  const [hoverGrid, setHoverGrid] = useState<{
    gridX: number;
    gridY: number;
    canPlace: boolean;
    width: number;
    height: number;
    placement: 'floor' | 'wall' | 'rug';
  } | null>(null);

  const decorateSnapshotRef = useRef<{
    roomLayout: PlacedFurniture[];
    furnitureInventory: Record<string, number>;
    activeThemeId: string;
    wallpaperThemeId?: string;
    floorThemeId?: string;
    lightingPreset: RoomLightingPreset;
  } | null>(null);

  const [showPetSidebar, setShowPetSidebar] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 1024) setShowPetSidebar(false);
      else setShowPetSidebar(true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const [toast, setToast] = useState<string | null>(null);
  const [rewardBanner, setRewardBanner] = useState<RewardToastData | null>(null);
  const [offlineBanner, setOfflineBanner] = useState<string | null>(null);

  const roomCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<RoomSimState>(createInitialRoomSimState());
  const saveRef = useRef<SaveData>(save);
  const decorateRef = useRef({
    decorateMode,
    selectedPlacementId,
    selectedPlacedUid,
    hoverGrid
  });

  saveRef.current = save;
  decorateRef.current = {
    decorateMode,
    selectedPlacementId,
    selectedPlacedUid,
    hoverGrid
  };

  const lang = save.settings.language;
  const txt = t(lang);

  const activePet: OwnedPet = useMemo(
    () => save.pets.find((p) => p.uid === save.activePetUid) || save.pets[0],
    [save.pets, save.activePetUid]
  );

  const activePetRoom = useMemo(() => getActivePetRoom(save), [save]);
  const activeRoomMotif = getRoomBgmMotif(activePetRoom);

  const isNight = useMemo(() => {
    if (save.settings.timeMode === 'night') return true;
    if (save.settings.timeMode === 'day') return false;
    const h = new Date().getHours();
    return h >= 19 || h < 6;
  }, [save.settings.timeMode]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  const showReward = useCallback((reward: RewardToastData) => {
    setRewardBanner(reward);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!rewardBanner) return;
    const id = setTimeout(() => setRewardBanner(null), 3800);
    return () => clearTimeout(id);
  }, [rewardBanner]);

  // Apply reducedAnimations to document root
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = save.settings.reducedAnimations
      ? 'true'
      : 'false';
  }, [save.settings.reducedAnimations]);

  // Mirror shellState to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = shellState;
  }, [shellState]);

  // Apply offline progression once on initial boot if returning after >= 2 minutes
  useEffect(() => {
    if (!existingSave) return;
    const active =
      existingSave.pets.find((p) => p.uid === existingSave.activePetUid) || existingSave.pets[0];
    const { pet: updatedPet, summary } = applySafeOfflineProgression(
      active,
      Date.now(),
      existingSave.lastSavedAt
    );
    if (summary) {
      setSave((prev) => ({
        ...prev,
        pets: prev.pets.map((p) => (p.uid === updatedPet.uid ? updatedPet : p))
      }));
      setOfflineBanner(
        lang === 'zh'
          ? `欢迎回来！离线 ${summary.cappedHours} 小时期间，${updatedPet.nickname} 安心睡了一觉（精力 +${summary.energyRecovered}）。`
          : `Welcome back! While away (${summary.cappedHours}h), ${updatedPet.nickname} rested safely (+${summary.energyRecovered} Energy).`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync Web Audio settings & BGM
  useEffect(() => {
    soundEngine.setSettings(
      save.settings.masterVolume,
      save.settings.bgmVolume,
      save.settings.sfxVolume,
      save.settings.muted
    );
  }, [save.settings]);

  useEffect(() => {
    if (shellState !== 'playing') {
      soundEngine.stopBgm();
      return;
    }
    if (activeModal === 'arcade') soundEngine.startBgm('arcade');
    else if (activeModal === 'shop') soundEngine.startBgm('shop');
    else if (save.activeEventId) soundEngine.startBgm('event');
    else soundEngine.startBgm('room', activeRoomMotif);
  }, [shellState, activeModal, save.activeEventId, activeRoomMotif]);

  // Auto-save whenever save changes (debounced 350ms) + periodic 10s gentle needs tick
  useEffect(() => {
    const tId = setTimeout(() => saveToLocalStorage(save), 350);
    return () => clearTimeout(tId);
  }, [save]);

  useEffect(() => {
    if (shellState !== 'playing') return;
    const timer = setInterval(() => {
      setSave((prev) => {
        const refreshed = refreshDailyAndWeeklyQuests(prev);
        return {
          ...refreshed,
          pets: refreshed.pets.map((p) =>
            p.uid === refreshed.activePetUid ? { ...p, needs: applyNeedsTick(p.needs, 10) } : p
          )
        };
      });
    }, 10000);
    return () => clearInterval(timer);
  }, [shellState]);

  const enterDecorateMode = useCallback(() => {
    const curRoom = getActivePetRoom(saveRef.current);
    decorateSnapshotRef.current = {
      roomLayout: curRoom.layout.map((item) => ({ ...item })),
      furnitureInventory: { ...saveRef.current.furnitureInventory },
      activeThemeId: curRoom.themeId,
      wallpaperThemeId: curRoom.wallpaperThemeId,
      floorThemeId: curRoom.floorThemeId,
      lightingPreset: curRoom.lightingPreset
    };
    setDecorateMode(true);
    setActiveModal(null);
  }, []);

  const exitDecorateKeep = useCallback(() => {
    decorateSnapshotRef.current = null;
    setDecorateMode(false);
    setSelectedPlacementId(null);
    setSelectedPlacedUid(null);
    setHoverGrid(null);
    setConfirmCancelDecor(false);
  }, []);

  const exitDecorateRestore = useCallback(() => {
    const snap = decorateSnapshotRef.current;
    if (snap) {
      setSave((prev) =>
        syncActivePetRoomToSave(
          {
            ...prev,
            roomLayout: snap.roomLayout,
            furnitureInventory: snap.furnitureInventory,
            activeThemeId: snap.activeThemeId
          },
          {
            themeId: snap.activeThemeId,
            wallpaperThemeId: snap.wallpaperThemeId,
            floorThemeId: snap.floorThemeId,
            lightingPreset: snap.lightingPreset,
            layout: snap.roomLayout
          }
        )
      );
    }
    exitDecorateKeep();
  }, [exitDecorateKeep]);

  // Escape / P Pause shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (shellState === 'title') return;
      if (e.key === 'Escape') {
        if (confirmCancelDecor) {
          setConfirmCancelDecor(false);
        } else if (activeModal) {
          setActiveModal(null);
        } else if (decorateMode) {
          exitDecorateKeep();
        } else {
          setShellState((s) => (s === 'playing' ? 'paused' : 'playing'));
        }
      } else if ((e.key === 'p' || e.key === 'P') && !activeModal && !decorateMode) {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          setShellState((s) => (s === 'playing' ? 'paused' : 'playing'));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shellState, activeModal, decorateMode, confirmCancelDecor, exitDecorateKeep]);

  // Helper: Commit state update + sync active pet room + evaluate new achievements
  const commitSaveUpdate = useCallback(
    (updater: (prev: SaveData) => SaveData) => {
      setSave((prev) => {
        const next = syncActivePetRoomToSave(updater(prev));
        const newlyUnlocked = evaluateNewAchievements(next);
        if (newlyUnlocked.length > 0) {
          const firstAch = ACHIEVEMENT_DEFS.find((a) => a.id === newlyUnlocked[0]);
          if (firstAch) {
            setTimeout(() => {
              soundEngine.playAchievement();
              showReward({
                title: `${next.settings.language === 'zh' ? '解锁成就' : 'Achievement Unlocked'}: ${
                  firstAch.title[next.settings.language]
                }`,
                subtitle: firstAch.description[next.settings.language],
                coins: firstAch.rewardCoins,
                gems: firstAch.rewardTokens,
                icon: 'trophy'
              });
            }, 60);
          }
          return {
            ...next,
            unlockedAchievements: [...next.unlockedAchievements, ...newlyUnlocked]
          };
        }
        return next;
      });
    },
    [showReward]
  );

  // 60FPS Decoupled Room Canvas Loop
  useEffect(() => {
    if (shellState !== 'playing') return;
    const canvas = roomCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const rawDt = (now - last) / 1000;
      last = now;
      const dt = Math.min(rawDt, 0.05);
      const sim = simRef.current;
      const curSave = saveRef.current;
      const curPet = curSave.pets.find((p) => p.uid === curSave.activePetUid) || curSave.pets[0];
      const dec = decorateRef.current;

      sim.blinkTimer -= dt;
      if (sim.blinkTimer <= 0) {
        sim.isBlinking = !sim.isBlinking;
        sim.blinkTimer = sim.isBlinking ? 0.14 : 2.2 + Math.random() * 2.5;
      }

      if (sim.speechTimer > 0) {
        sim.speechTimer -= dt;
        if (sim.speechTimer <= 0) sim.speechText = null;
      }

      if (sim.actionLockTimer > 0) {
        sim.actionLockTimer -= dt;
        const dx = sim.targetX - sim.petX;
        const dy = sim.targetY - sim.petY;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          sim.facingRight = dx >= 0;
          const speed = 58;
          sim.petX += (dx / dist) * speed * dt;
          sim.petY += (dy / dist) * speed * dt;
        }
        if (sim.actionLockTimer <= 0) {
          sim.animState = 'idle';
        }
      } else {
        const dx = sim.targetX - sim.petX;
        const dy = sim.targetY - sim.petY;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          sim.animState = 'walk';
          sim.facingRight = dx >= 0;
          const speed = 38;
          sim.petX += (dx / dist) * speed * dt;
          sim.petY += (dy / dist) * speed * dt;
        } else {
          sim.stateTimer -= dt;
          if (sim.stateTimer <= 0) {
            const r = Math.random();
            if (curPet.needs.energy < 28 || r < 0.16) {
              sim.animState = 'sleep';
              sim.stateTimer = 4.5;
              if (curSave.settings.showParticles) {
                spawnParticles(sim, sim.petX + 10, sim.petY - 20, 'zzz', 2);
              }
            } else if (r < 0.42) {
              sim.animState = 'sit';
              sim.stateTimer = 3.2;
            } else if (r < 0.56) {
              sim.animState = 'idle';
              sim.facingRight = !sim.facingRight;
              sim.stateTimer = 2.5;
            } else {
              sim.targetX = 76 + Math.random() * 320;
              sim.targetY = FLOOR_TOP_Y + 34 + Math.random() * 88;
              sim.stateTimer = 3.0;
            }
          }
        }
      }

      if (sim.activeFurnEffect) {
        sim.activeFurnEffect.timer -= dt;
        if (sim.activeFurnEffect.timer <= 0) {
          sim.activeFurnEffect = null;
        }
      }

      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const pt = sim.particles[i];
        pt.life += dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.life >= pt.maxLife) sim.particles.splice(i, 1);
      }

      const curRoom = getActivePetRoom(curSave);
      renderRoomCanvas(ctx, {
        themeId: curRoom.themeId,
        wallpaperThemeId: curRoom.wallpaperThemeId,
        floorThemeId: curRoom.floorThemeId,
        lightingPreset: curRoom.lightingPreset,
        layout: curRoom.layout,
        activePet: curPet,
        secondaryPets: curSave.pets.filter((p) => p.uid !== curPet.uid),
        sim,
        timeSec: now / 1000,
        isNight:
          curSave.settings.timeMode === 'night'
            ? true
            : curSave.settings.timeMode === 'day'
            ? false
            : new Date().getHours() >= 19 || new Date().getHours() < 6,
        editMode: dec.decorateMode,
        selectedUid: dec.selectedPlacedUid,
        hoverGrid: dec.hoverGrid,
        activeEventId: curSave.activeEventId
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [shellState]);

  const triggerPetReaction = useCallback(
    (
      anim: RoomSimState['animState'],
      particle: 'heart' | 'zzz' | 'bubble' | 'sparkle' | 'note' | 'crumb',
      quote?: string,
      targetX?: number,
      targetY?: number
    ) => {
      const sim = simRef.current;
      if (targetX !== undefined && targetY !== undefined) {
        sim.targetX = targetX;
        sim.targetY = targetY;
      }
      sim.animState = anim;
      sim.actionLockTimer = 2.6;
      if (quote) {
        sim.speechText = quote;
        sim.speechTimer = 3.4;
      }
      if (saveRef.current.settings.showParticles) {
        spawnParticles(sim, sim.petX, sim.petY - 22, particle, 6);
      }
    },
    []
  );

  const handlePetClick = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playPetHappy();
    const sp = PET_SPECIES_MAP[activePet.speciesId];
    const quotes = sp?.quotes[lang] || ['Meow!'];
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    triggerPetReaction('happy', 'heart', quote);

    commitSaveUpdate((prev) => {
      const expRes = addPlayerExp(prev.playerLevel, prev.playerExp, 8);
      return {
        ...prev,
        playerLevel: expRes.level,
        playerExp: expRes.exp,
        pets: prev.pets.map((p) => {
          if (p.uid !== prev.activePetUid) return p;
          const g = addPetGrowthExp(p, 5);
          return {
            ...g.pet,
            totalInteractions: p.totalInteractions + 1,
            needs: {
              ...p.needs,
              happiness: clampNeed(p.needs.happiness + 4),
              friendship: clampNeed(p.needs.friendship + 2)
            }
          };
        }),
        stats: {
          ...prev.stats,
          pet_click_count: prev.stats.pet_click_count + 1,
          daily_pet_click_count: prev.stats.daily_pet_click_count + 1
        }
      };
    });
  }, [activePet.speciesId, lang, triggerPetReaction, commitSaveUpdate]);

  const handleFeed = (foodId: string) => {
    const food = FOOD_MAP[foodId];
    if (!food || (save.foodInventory[foodId] || 0) <= 0) return;
    soundEngine.playEat();
    const fav = isFavoriteFood(activePet.speciesId, foodId);
    const bowl = save.roomLayout.find((p) => FURNITURE_MAP[p.itemId]?.interactAction === 'eat');
    const bx = bowl ? gridToScreen(bowl.gridX, bowl.gridY, 'floor').x + 15 : 150;
    const by = bowl ? gridToScreen(bowl.gridX, bowl.gridY, 'floor').y + 12 : 220;

    triggerPetReaction(
      'eat',
      'crumb',
      fav
        ? lang === 'zh'
          ? `最爱的${food.name.zh}！太幸福啦！`
          : `My favorite ${food.name.en}!!`
        : lang === 'zh'
        ? `真好吃~ (${food.name.zh})`
        : `Yummy ${food.name.en}!`,
      bx,
      by
    );

    commitSaveUpdate((prev) => {
      const mult = fav ? 1.35 : 1;
      const expGain = Math.round(food.effects.exp * mult);
      const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, Math.round(expGain * 0.8));
      const qty = (prev.foodInventory[foodId] || 1) - 1;
      const nextFoodInv = { ...prev.foodInventory };
      if (qty <= 0) delete nextFoodInv[foodId];
      else nextFoodInv[foodId] = qty;

      let evolvedStage: string | null = null;
      let evolvedPetName = '';
      const nextPets = prev.pets.map((p) => {
        if (p.uid !== prev.activePetUid) return p;
        const g = addPetGrowthExp(p, expGain);
        if (g.evolvedFrom) {
          evolvedStage = t(prev.settings.language).stages[g.pet.stage];
          evolvedPetName = p.nickname;
        }
        return {
          ...g.pet,
          needs: {
            hunger: clampNeed(p.needs.hunger + food.effects.hunger),
            happiness: clampNeed(p.needs.happiness + food.effects.happiness * mult),
            cleanliness: p.needs.cleanliness,
            energy: clampNeed(p.needs.energy + food.effects.energy),
            health: clampNeed(p.needs.health + food.effects.health),
            friendship: clampNeed(p.needs.friendship + food.effects.friendship * mult)
          }
        };
      });

      if (evolvedStage) {
        setTimeout(() => {
          soundEngine.playAchievement();
          showReward({
            title:
              prev.settings.language === 'zh'
                ? `${evolvedPetName} 进化到 ${evolvedStage} 啦！`
                : `${evolvedPetName} evolved to ${evolvedStage}!`,
            icon: 'growth',
            exp: expGain
          });
        }, 100);
      }

      return {
        ...prev,
        playerLevel: pExp.level,
        playerExp: pExp.exp,
        foodInventory: nextFoodInv,
        pets: nextPets,
        discoveredFoods: prev.discoveredFoods.includes(foodId)
          ? prev.discoveredFoods
          : [...prev.discoveredFoods, foodId],
        stats: {
          ...prev.stats,
          feed_count: prev.stats.feed_count + 1,
          daily_feed_count: prev.stats.daily_feed_count + 1,
          weekly_feed_count: prev.stats.weekly_feed_count + 1
        }
      };
    });
  };

  const handleDrinkWater = () => {
    soundEngine.playBath();
    const bowl = save.roomLayout.find((p) => FURNITURE_MAP[p.itemId]?.interactAction === 'drink');
    const bx = bowl ? gridToScreen(bowl.gridX, bowl.gridY, 'floor').x + 15 : 180;
    const by = bowl ? gridToScreen(bowl.gridX, bowl.gridY, 'floor').y + 12 : 220;
    triggerPetReaction('drink', 'bubble', lang === 'zh' ? '咕咚咕咚~ 清甜甘冽！' : 'Refreshing cool water!', bx, by);
    commitSaveUpdate((prev) => ({
      ...prev,
      pets: prev.pets.map((p) =>
        p.uid === prev.activePetUid
          ? {
              ...p,
              needs: {
                ...p.needs,
                hunger: clampNeed(p.needs.hunger + 8),
                health: clampNeed(p.needs.health + 10),
                happiness: clampNeed(p.needs.happiness + 6)
              }
            }
          : p
      )
    }));
  };

  const handlePlayToy = (toyId: string) => {
    const toy = TOY_MAP[toyId];
    if (!toy) return;
    soundEngine.playPetHappy();
    const fav = isFavoriteToy(activePet.speciesId, toyId);
    triggerPetReaction(
      'play',
      'sparkle',
      fav
        ? lang === 'zh'
          ? `耶！是我最爱的${toy.name.zh}！`
          : `Yay! My favorite ${toy.name.en}!`
        : lang === 'zh'
        ? '好好玩呀！再来一次！'
        : 'So much fun! Again!'
    );
    commitSaveUpdate((prev) => {
      const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, 18);
      return {
        ...prev,
        playerLevel: pExp.level,
        playerExp: pExp.exp,
        pets: prev.pets.map((p) => {
          if (p.uid !== prev.activePetUid) return p;
          const g = addPetGrowthExp(p, toy.expGain);
          return {
            ...g.pet,
            needs: {
              ...p.needs,
              happiness: clampNeed(p.needs.happiness + toy.happinessGain * (fav ? 1.3 : 1)),
              energy: clampNeed(p.needs.energy - 6),
              friendship: clampNeed(p.needs.friendship + 5)
            }
          };
        }),
        stats: {
          ...prev.stats,
          play_count: prev.stats.play_count + 1,
          daily_play_count: prev.stats.daily_play_count + 1
        }
      };
    });
  };

  const handleBath = () => {
    soundEngine.playBath();
    triggerPetReaction('bath', 'bubble', lang === 'zh' ? '香喷喷的泡泡浴最舒服啦！' : 'Sparkly clean bubbles!');
    commitSaveUpdate((prev) => {
      const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, 16);
      return {
        ...prev,
        playerLevel: pExp.level,
        playerExp: pExp.exp,
        pets: prev.pets.map((p) => {
          if (p.uid !== prev.activePetUid) return p;
          const g = addPetGrowthExp(p, 16);
          return {
            ...g.pet,
            needs: {
              ...p.needs,
              cleanliness: clampNeed(p.needs.cleanliness + 38),
              health: clampNeed(p.needs.health + 8),
              happiness: clampNeed(p.needs.happiness + 10),
              friendship: clampNeed(p.needs.friendship + 4)
            }
          };
        }),
        stats: {
          ...prev.stats,
          bath_count: prev.stats.bath_count + 1,
          daily_bath_count: prev.stats.daily_bath_count + 1
        }
      };
    });
  };

  const handleBrush = () => {
    soundEngine.playPetHappy();
    triggerPetReaction('happy', 'sparkle', lang === 'zh' ? '梳毛毛软乎乎的真惬意~' : 'Fluffy & silky smooth!');
    commitSaveUpdate((prev) => ({
      ...prev,
      pets: prev.pets.map((p) => {
        if (p.uid !== prev.activePetUid) return p;
        const g = addPetGrowthExp(p, 12);
        return {
          ...g.pet,
          needs: {
            ...p.needs,
            cleanliness: clampNeed(p.needs.cleanliness + 18),
            happiness: clampNeed(p.needs.happiness + 12),
            friendship: clampNeed(p.needs.friendship + 8)
          }
        };
      }),
      stats: { ...prev.stats, brush_count: prev.stats.brush_count + 1 }
    }));
  };

  const handleRest = () => {
    soundEngine.playUiClick();
    const bed = save.roomLayout.find((p) => FURNITURE_MAP[p.itemId]?.interactAction === 'sleep');
    const bx = bed ? gridToScreen(bed.gridX, bed.gridY, 'floor').x + 35 : 85;
    const by = bed ? gridToScreen(bed.gridX, bed.gridY, 'floor').y + 18 : 165;
    triggerPetReaction('sleep', 'zzz', lang === 'zh' ? '晚安好梦… Zzz' : 'Sweet cozy dreams... Zzz', bx, by);
    commitSaveUpdate((prev) => ({
      ...prev,
      pets: prev.pets.map((p) =>
        p.uid === prev.activePetUid
          ? {
              ...p,
              needs: {
                ...p.needs,
                energy: clampNeed(p.needs.energy + 36),
                health: clampNeed(p.needs.health + 10)
              }
            }
          : p
      ),
      stats: { ...prev.stats, sleep_count: prev.stats.sleep_count + 1 }
    }));
    showToast(lang === 'zh' ? `${activePet.nickname} 正在舒舒服服地打盹 Zzz` : `${activePet.nickname} is taking a cozy nap!`);
  };

  const getLogicalCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = roomCanvasRef.current;
    if (!canvas) return { cx: 0, cy: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      cx: ((clientX - rect.left) / rect.width) * CANVAS_W,
      cy: ((clientY - rect.top) / rect.height) * CANVAS_H
    };
  };

  const handleRoomPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!decorateMode) {
      if (hoverGrid) setHoverGrid(null);
      return;
    }
    const { cx, cy } = getLogicalCanvasCoords(e.clientX, e.clientY);
    const activeItemId =
      selectedPlacementId ||
      save.roomLayout.find((p) => p.uid === selectedPlacedUid)?.itemId;

    if (!activeItemId) {
      setHoverGrid(null);
      return;
    }
    const def = FURNITURE_MAP[activeItemId];
    if (!def) return;
    const { gridX, gridY } = screenToGrid(cx, cy, def.placement);
    const canPlace = canPlaceFurniture(
      activeItemId,
      gridX,
      gridY,
      save.roomLayout,
      selectedPlacementId ? undefined : selectedPlacedUid || undefined
    );
    setHoverGrid({
      gridX,
      gridY,
      canPlace,
      width: def.width,
      height: def.height,
      placement: def.placement
    });
  };

  const handleRoomClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    const { cx, cy } = getLogicalCanvasCoords(e.clientX, e.clientY);

    if (decorateMode) {
      if (selectedPlacementId) {
        const def = FURNITURE_MAP[selectedPlacementId];
        if (!def) return;
        const { gridX, gridY } = screenToGrid(cx, cy, def.placement);
        if (!canPlaceFurniture(selectedPlacementId, gridX, gridY, save.roomLayout)) {
          showToast(lang === 'zh' ? '这里空间不够或有家具重叠哦！' : 'Space blocked or out of bounds!');
          return;
        }
        soundEngine.playUiClick();
        const newPlaced: PlacedFurniture = {
          uid: `f_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          itemId: selectedPlacementId,
          gridX,
          gridY,
          flipped: false
        };
        commitSaveUpdate((prev) => {
          const qty = (prev.furnitureInventory[selectedPlacementId] || 0) - 1;
          const nextInv = { ...prev.furnitureInventory };
          if (qty <= 0) {
            delete nextInv[selectedPlacementId];
            setSelectedPlacementId(null);
          } else {
            nextInv[selectedPlacementId] = qty;
          }
          return {
            ...prev,
            furnitureInventory: nextInv,
            roomLayout: [...prev.roomLayout, newPlaced],
            discoveredFurniture: prev.discoveredFurniture.includes(selectedPlacementId)
              ? prev.discoveredFurniture
              : [...prev.discoveredFurniture, selectedPlacementId],
            stats: { ...prev.stats, furniture_placed: prev.stats.furniture_placed + 1 }
          };
        });
        setSelectedPlacedUid(newPlaced.uid);
        return;
      }

      const clickedPlaced = [...save.roomLayout]
        .reverse()
        .find((p) => {
          const def = FURNITURE_MAP[p.itemId];
          if (!def) return false;
          const pos = gridToScreen(p.gridX, p.gridY, def.placement);
          return (
            cx >= pos.x &&
            cx <= pos.x + def.width * pos.cellW &&
            cy >= pos.y &&
            cy <= pos.y + def.height * pos.cellH
          );
        });

      if (clickedPlaced && clickedPlaced.uid !== selectedPlacedUid) {
        setSelectedPlacedUid(clickedPlaced.uid);
        soundEngine.playUiClick();
        return;
      }

      if (selectedPlacedUid) {
        const current = save.roomLayout.find((p) => p.uid === selectedPlacedUid);
        const def = current ? FURNITURE_MAP[current.itemId] : null;
        if (current && def) {
          const { gridX, gridY } = screenToGrid(cx, cy, def.placement);
          if (canPlaceFurniture(current.itemId, gridX, gridY, save.roomLayout, current.uid)) {
            soundEngine.playUiClick();
            commitSaveUpdate((prev) => ({
              ...prev,
              roomLayout: prev.roomLayout.map((p) =>
                p.uid === current.uid ? { ...p, gridX, gridY } : p
              )
            }));
          } else {
            showToast(lang === 'zh' ? '无法移动到重叠位置' : 'Cannot move onto occupied cells');
          }
        }
      }
      return;
    }

    const sim = simRef.current;
    if (Math.abs(cx - sim.petX) < 34 && cy >= sim.petY - 56 && cy <= sim.petY + 18) {
      handlePetClick();
      return;
    }

    const clickedFurn = [...save.roomLayout]
      .reverse()
      .find((p) => {
        const def = FURNITURE_MAP[p.itemId];
        if (!def || !def.interactAction) return false;
        const pos = gridToScreen(p.gridX, p.gridY, def.placement);
        return (
          cx >= pos.x &&
          cx <= pos.x + def.width * pos.cellW &&
          cy >= pos.y - 12 &&
          cy <= pos.y + def.height * pos.cellH
        );
      });

    if (clickedFurn) {
      const def = FURNITURE_MAP[clickedFurn.itemId];
      const pos = gridToScreen(clickedFurn.gridX, clickedFurn.gridY, def?.placement || 'floor');
      if (def?.interactAction === 'sleep') handleRest();
      else if (def?.interactAction === 'drink') handleDrinkWater();
      else if (def?.interactAction === 'eat') setActiveModal('feed');
      else if (def?.shape === 'hamster_wheel') {
        sim.activeFurnEffect = { uid: clickedFurn.uid, kind: 'spin', timer: 3.4 };
        triggerPetReaction('run', 'sparkle', `${def.name[lang]}!`, pos.x + 20, pos.y + 20);
        soundEngine.playPetHappy();
      } else if (def?.shape === 'pool' || def?.shape === 'tub') {
        sim.activeFurnEffect = { uid: clickedFurn.uid, kind: 'splash', timer: 3.0 };
        spawnParticles(sim, pos.x + 22, pos.y + 8, 'bubble', 8);
        triggerPetReaction('play', 'bubble', `${def.name[lang]}!`, pos.x + 24, pos.y + 18);
        soundEngine.playBath();
      } else if (def?.shape === 'ice_slide' || def?.shape === 'slide') {
        sim.activeFurnEffect = { uid: clickedFurn.uid, kind: 'bounce', timer: 2.8 };
        triggerPetReaction('play', 'sparkle', `${def.name[lang]}!`, pos.x + 20, pos.y + 18);
        soundEngine.playPetHappy();
      } else if (def?.interactAction === 'light' || def?.shape === 'jellyfish_lamp' || def?.shape === 'fireplace') {
        sim.activeFurnEffect = { uid: clickedFurn.uid, kind: 'glow', timer: 3.5 };
        triggerPetReaction('happy', 'sparkle', def.name[lang], pos.x + 15, pos.y + 15);
        soundEngine.playUiClick();
      } else if (def?.interactAction === 'play') {
        triggerPetReaction('play', 'sparkle', `${def.name[lang]}!`, pos.x + 15, pos.y + 15);
        soundEngine.playPetHappy();
      } else {
        triggerPetReaction('interact', 'note', def?.name[lang], pos.x + 15, pos.y + 15);
        soundEngine.playUiClick();
      }
    } else if (cy > FLOOR_TOP_Y) {
      sim.targetX = Math.max(40, Math.min(CANVAS_W - 40, cx));
      sim.targetY = Math.max(FLOOR_TOP_Y + 20, Math.min(CANVAS_H - 18, cy));
      sim.actionLockTimer = 0;
    }
  };

  const openPhotoMode = useCallback(() => {
    const canvas = roomCanvasRef.current;
    if (canvas) {
      setPhotoPreviewUrl(canvas.toDataURL('image/png'));
    }
    setActiveModal('photo');
  }, []);

  const handlePhotoCapture = (frameName: string, caption: string) => {
    const canvas = roomCanvasRef.current;
    const dataUrl = canvas ? canvas.toDataURL('image/png') : photoPreviewUrl;
    soundEngine.playAchievement();
    commitSaveUpdate((prev) => ({
      ...prev,
      memories: [
        ...prev.memories,
        {
          id: `photo_${Date.now()}`,
          title: {
            zh: `${activePet.nickname} · ${frameName}`,
            en: `${activePet.nickname} · ${frameName}`
          },
          caption: { zh: caption, en: caption },
          petUid: activePet.uid,
          petName: activePet.nickname,
          timestamp: Date.now(),
          type: 'photo',
          imageDataUrl: dataUrl
        }
      ],
      stats: { ...prev.stats, photo_taken: prev.stats.photo_taken + 1 }
    }));
    showReward({
      title: lang === 'zh' ? '照片已珍藏进回忆相册！' : 'Photo Saved to Memory Album!',
      subtitle: caption,
      exp: 15,
      icon: 'camera'
    });
    setActiveModal('memories');
  };

  const handleDiscardBagItem = (
    kind: 'food' | 'furniture' | 'fashion' | 'toy',
    id: string,
    refundCoins: number
  ) => {
    soundEngine.playCoin();
    commitSaveUpdate((prev) => {
      let next = { ...prev, coins: prev.coins + refundCoins };
      if (kind === 'food') {
        const qty = (prev.foodInventory[id] || 0) - 1;
        const copy = { ...prev.foodInventory };
        if (qty <= 0) delete copy[id];
        else copy[id] = qty;
        next.foodInventory = copy;
      } else if (kind === 'furniture') {
        const qty = (prev.furnitureInventory[id] || 0) - 1;
        const copy = { ...prev.furnitureInventory };
        if (qty <= 0) delete copy[id];
        else copy[id] = qty;
      } else if (kind === 'fashion') {
        next.fashionInventory = prev.fashionInventory.filter((x) => x !== id);
        next.pets = prev.pets.map((p) => {
          const item = CLOTHING_MAP[id];
          if (!item || p.equipped[item.category] !== id) return p;
          return { ...p, equipped: { ...p.equipped, [item.category]: undefined } };
        });
      } else if (kind === 'toy') {
        next.toyInventory = prev.toyInventory.filter((x) => x !== id);
      }
      return next;
    });
    showToast(
      lang === 'zh' ? `已回收物品，返还 ${refundCoins} 金币` : `Discarded item (+${refundCoins} Coins)`
    );
  };

  const buyWithCoins = (price: number, apply: (prev: SaveData) => SaveData, itemName: string) => {
    if (save.coins < price) {
      showToast(lang === 'zh' ? '金币不足，去玩小游戏或做任务赚取吧！' : 'Not enough coins!');
      return;
    }
    soundEngine.playCoin();
    commitSaveUpdate((prev) => ({
      ...apply(prev),
      coins: prev.coins - price,
      stats: {
        ...prev.stats,
        shop_buys: prev.stats.shop_buys + 1,
        daily_shop_buys: prev.stats.daily_shop_buys + 1
      }
    }));
    showToast(`${lang === 'zh' ? '已购买' : 'Purchased'}: ${itemName}`);
  };

  const claimableQuests = useMemo(() => countClaimableQuests(save), [save]);
  const claimableAchs = useMemo(() => countClaimableAchievements(save), [save]);

  const enterRoomWithBriefLoad = (action: () => void, customMessage?: string) => {
    setLoadingMessage(customMessage || null);
    setIsLoadingTransition(true);
    action();
    setTimeout(() => {
      setIsLoadingTransition(false);
      setLoadingMessage(null);
    }, 340);
  };

  if (shellState === 'title') {
    return (
      <>
        <TitleScreen
          hasExistingSave={Boolean(existingSave)}
          language={lang}
          onSelectLanguage={(newLang) =>
            setSave((prev) => ({ ...prev, settings: { ...prev.settings, language: newLang } }))
          }
          onContinue={() => {
            soundEngine.unlock();
            soundEngine.playUiClick();
            enterRoomWithBriefLoad(() => setShellState('playing'));
          }}
          onStartNewGame={(starterSpeciesId, nickname) => {
            soundEngine.unlock();
            soundEngine.playAchievement();
            const fresh = createNewSaveData(starterSpeciesId, nickname);
            fresh.settings.language = lang;
            setSave(fresh);
            saveToLocalStorage(fresh);
            simRef.current = createInitialRoomSimState();
            enterRoomWithBriefLoad(
              () => setShellState('playing'),
              `${txt.switchingRoomPrefix} ${nickname}${txt.roomSuffix}`
            );
          }}
        />
        {isLoadingTransition && (
          <LoadingScreen speciesId={activePet.speciesId} message={loadingMessage || txt.loadingText} />
        )}
      </>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col bg-[#241436] overflow-hidden select-none">
      {isLoadingTransition && (
        <LoadingScreen speciesId={activePet.speciesId} message={loadingMessage || txt.loadingText} />
      )}

      {/* Main Interactive Room Viewport */}
      <div className="relative flex-1 min-h-0 flex items-stretch justify-center overflow-hidden">
        <canvas
          ref={roomCanvasRef}
          data-testid="room-canvas"
          width={CANVAS_W}
          height={CANVAS_H}
          onClick={handleRoomClick}
          onPointerMove={handleRoomPointerMove}
          onPointerLeave={() => setHoverGrid(null)}
          className="w-full h-full object-contain sm:object-cover pixelated cursor-pointer touch-none"
        />

        {/* HUD Overlay Wrapper */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-0 sm:p-1">
          {/* Top HUD + Main Middle Row */}
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <TopHud
                  playerName={save.playerName}
                  playerLevel={save.playerLevel}
                  playerExp={save.playerExp}
                  activePetSpeciesId={activePet.speciesId}
                  roomName={activePetRoom.roomName[lang]}
                  affection={activePet.needs.friendship}
                  coins={save.coins}
                  eventTokens={save.eventTokens}
                  isNight={isNight}
                  muted={save.settings.muted}
                  language={lang}
                  showPetSidebar={showPetSidebar}
                  onToggleSidebar={() => setShowPetSidebar((v) => !v)}
                  onToggleMute={() =>
                    setSave((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, muted: !prev.settings.muted }
                    }))
                  }
                  onOpenSettings={() => {
                    soundEngine.playUiClick();
                    setActiveModal('settings');
                  }}
                  onOpenProfileTip={() => {
                    soundEngine.playUiClick();
                    setActiveModal('memories');
                  }}
                />
              </div>
            </div>

            {/* Left Dock + Quick Room Edge Tools + Right Pet Status Sidebar */}
            <div className="flex-1 min-h-0 flex items-start justify-between px-0 sm:px-2 pt-1">
              <LeftDock
                language={lang}
                claimableQuests={claimableQuests}
                claimableAchievements={claimableAchs}
                activeEventId={save.activeEventId}
                onOpenQuests={() => {
                  soundEngine.playUiClick();
                  setQuestsTab('quests');
                  setActiveModal('quests');
                }}
                onOpenAchievements={() => {
                  soundEngine.playUiClick();
                  setQuestsTab('achievements');
                  setActiveModal('achievements');
                }}
                onOpenEvents={() => {
                  soundEngine.playUiClick();
                  setActiveModal('events');
                }}
              />

              <div className="pr-2 sm:pr-3 pt-1 max-h-full flex items-start gap-2">
                {/* Quick Right-Edge Floating Camera & Wardrobe buttons matching reference */}
                {!decorateMode && (
                  <div className="pointer-events-auto flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      data-testid="quick-photo-btn"
                      aria-label={txt.photoMode}
                      title={txt.photoMode}
                      onClick={() => {
                        soundEngine.playUiClick();
                        openPhotoMode();
                      }}
                      className="pixel-btn pixel-btn-cream w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center"
                    >
                      <PixelSprite kind="ui" id="camera" size={22} alt={txt.photoMode} />
                    </button>
                    <button
                      type="button"
                      data-testid="quick-fashion-btn"
                      aria-label={txt.fashion}
                      title={txt.fashion}
                      onClick={() => {
                        soundEngine.playUiClick();
                        setActiveModal('fashion');
                      }}
                      className="pixel-btn pixel-btn-cream w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center"
                    >
                      <PixelSprite kind="ui" id="fashion" size={22} alt={txt.fashion} />
                    </button>
                  </div>
                )}

                <PetInfoSidebar
                  pet={activePet}
                  roomName={activePetRoom.roomName[lang]}
                  language={lang}
                  visible={showPetSidebar}
                  onClose={() => setShowPetSidebar(false)}
                  onOpenPetsCollection={() => setActiveModal('pets')}
                  onOpenGrowth={() => setActiveModal('growth')}
                />
              </div>
            </div>
          </div>

          {/* Bottom Area: Decorate Drawer OR Primary Action Dock */}
          <div className="w-full px-1 sm:px-2 pt-1">
            {decorateMode ? (
              <DecorateDrawer
                language={lang}
                roomState={activePetRoom}
                furnitureInventory={save.furnitureInventory}
                ownedThemes={save.ownedThemes}
                selectedPlacementId={selectedPlacementId}
                selectedPlacedItem={save.roomLayout.find((p) => p.uid === selectedPlacedUid) || null}
                onSelectPlacementId={(id) => {
                  setSelectedPlacementId(id);
                  setSelectedPlacedUid(null);
                }}
                onApplyWallpaperTheme={(themeId) => {
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) => syncActivePetRoomToSave(prev, { wallpaperThemeId: themeId }));
                }}
                onApplyFloorTheme={(themeId) => {
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) => syncActivePetRoomToSave(prev, { floorThemeId: themeId }));
                }}
                onApplyFullTheme={(themeId) => {
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) =>
                    syncActivePetRoomToSave(
                      { ...prev, activeThemeId: themeId },
                      { themeId, wallpaperThemeId: themeId, floorThemeId: themeId }
                    )
                  );
                }}
                onChangeLighting={(preset) => {
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) => syncActivePetRoomToSave(prev, { lightingPreset: preset }));
                }}
                onApplySavedLayout={(idx) => {
                  const targetSaved = activePetRoom.savedLayouts[idx];
                  if (!targetSaved) return;
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) =>
                    syncActivePetRoomToSave(
                      {
                        ...prev,
                        activeThemeId: targetSaved.themeId,
                        roomLayout: targetSaved.layout.map((i) => ({ ...i }))
                      },
                      {
                        themeId: targetSaved.themeId,
                        wallpaperThemeId: targetSaved.wallpaperThemeId || targetSaved.themeId,
                        floorThemeId: targetSaved.floorThemeId || targetSaved.themeId,
                        layout: targetSaved.layout.map((i) => ({ ...i }))
                      }
                    )
                  );
                  showToast(lang === 'zh' ? `已应用「${targetSaved.name}」` : `Applied ${targetSaved.name}`);
                }}
                onRestoreSignatureRoom={() => {
                  soundEngine.playAchievement();
                  const fresh = createUniqueRoomForSpecies(
                    activePet.speciesId,
                    activePet.uid,
                    activePet.nickname
                  );
                  commitSaveUpdate((prev) =>
                    syncActivePetRoomToSave(
                      {
                        ...prev,
                        activeThemeId: fresh.themeId,
                        roomLayout: fresh.layout
                      },
                      {
                        themeId: fresh.themeId,
                        wallpaperThemeId: fresh.wallpaperThemeId,
                        floorThemeId: fresh.floorThemeId,
                        lightingPreset: 'auto',
                        layout: fresh.layout
                      }
                    )
                  );
                  showToast(
                    lang === 'zh'
                      ? `已恢复${activePet.nickname}的专属主题屋！`
                      : `Restored ${activePet.nickname}'s signature room!`
                  );
                }}
                onRotateSelected={() => {
                  if (!selectedPlacedUid) return;
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) => ({
                    ...prev,
                    roomLayout: prev.roomLayout.map((p) =>
                      p.uid === selectedPlacedUid ? { ...p, flipped: !p.flipped } : p
                    )
                  }));
                }}
                onRemoveSelected={() => {
                  if (!selectedPlacedUid) return;
                  const target = save.roomLayout.find((p) => p.uid === selectedPlacedUid);
                  if (!target) return;
                  soundEngine.playUiClick();
                  commitSaveUpdate((prev) => ({
                    ...prev,
                    roomLayout: prev.roomLayout.filter((p) => p.uid !== target.uid),
                    furnitureInventory: {
                      ...prev.furnitureInventory,
                      [target.itemId]: (prev.furnitureInventory[target.itemId] || 0) + 1
                    }
                  }));
                  setSelectedPlacedUid(null);
                }}
                onSaveLayout={() => {
                  soundEngine.playAchievement();
                  commitSaveUpdate((prev) => {
                    const room = getActivePetRoom(prev);
                    const nextSaved = [
                      {
                        name: `${activePet.nickname} #${room.savedLayouts.length + 1}`,
                        themeId: room.themeId,
                        wallpaperThemeId: room.wallpaperThemeId,
                        floorThemeId: room.floorThemeId,
                        layout: prev.roomLayout.map((i) => ({ ...i }))
                      },
                      ...room.savedLayouts.slice(0, 4)
                    ];
                    return syncActivePetRoomToSave(
                      { ...prev, savedLayouts: nextSaved },
                      { savedLayouts: nextSaved, layout: prev.roomLayout.map((i) => ({ ...i })) }
                    );
                  });
                  showToast(lang === 'zh' ? '专属房间方案已保存！' : 'Pet room layout saved!');
                  exitDecorateKeep();
                }}
                onCancelLayout={() => {
                  const snap = decorateSnapshotRef.current;
                  const dirty =
                    snap &&
                    (snap.activeThemeId !== activePetRoom.themeId ||
                      snap.wallpaperThemeId !== activePetRoom.wallpaperThemeId ||
                      snap.floorThemeId !== activePetRoom.floorThemeId ||
                      snap.lightingPreset !== activePetRoom.lightingPreset ||
                      JSON.stringify(snap.roomLayout) !== JSON.stringify(activePetRoom.layout));
                  if (dirty) {
                    setConfirmCancelDecor(true);
                  } else {
                    exitDecorateKeep();
                  }
                }}
              />
            ) : (
              <BottomActionDock
                language={lang}
                activeModal={activeModal}
                decorateMode={decorateMode}
                onSelectAction={(act) => {
                  soundEngine.unlock();
                  if (act === 'sleep') {
                    handleRest();
                  } else if (act === 'decorate') {
                    soundEngine.playUiClick();
                    if (decorateMode) exitDecorateKeep();
                    else enterDecorateMode();
                  } else {
                    soundEngine.playUiClick();
                    setDecorateMode(false);
                    setActiveModal(act);
                  }
                }}
              />
            )}
          </div>
        </div>

        {/* Reward Celebration Banner */}
        <RewardBanner reward={rewardBanner} onDismiss={() => setRewardBanner(null)} />

        {/* Toast Notification */}
        {toast && !rewardBanner && (
          <div
            role="status"
            className="absolute top-16 left-1/2 -translate-x-1/2 z-50 pixel-panel px-4 py-2 text-xs sm:text-sm font-bold text-[#352047] bg-[#fff4c7]"
          >
            {toast}
          </div>
        )}

        {/* Offline Welcome Back Banner */}
        {offlineBanner && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 pixel-panel p-3 max-w-md flex items-center gap-3">
            <PixelSprite kind="pet" id={activePet.speciesId} size={40} alt={activePet.nickname} />
            <p className="text-xs font-bold text-[#352047] flex-1">{offlineBanner}</p>
            <PixelButton variant="gold" size="xs" onClick={() => setOfflineBanner(null)}>
              OK
            </PixelButton>
          </div>
        )}
      </div>

      {/* Confirm Discard Unsaved Decor Edits */}
      <ConfirmDialog
        open={confirmCancelDecor}
        title={lang === 'zh' ? '放弃本次装修调整？' : 'Discard Unsaved Decor?'}
        message={
          lang === 'zh'
            ? '是否放弃未保存的房间布置并还原之前的布局？'
            : 'Revert room layout and theme to before editing?'
        }
        confirmLabel={txt.confirm}
        cancelLabel={txt.cancel}
        danger
        onCancel={() => setConfirmCancelDecor(false)}
        onConfirm={exitDecorateRestore}
      />

      {/* Modals */}
      {activeModal === 'feed' && (
        <FeedModal
          language={lang}
          pet={activePet}
          foodInventory={save.foodInventory}
          onFeed={handleFeed}
          onDrinkWater={handleDrinkWater}
          onOpenShop={() => setActiveModal('shop')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'play' && (
        <PlayModal
          language={lang}
          pet={activePet}
          toyInventory={save.toyInventory}
          onPlayToy={handlePlayToy}
          onOpenArcade={() => setActiveModal('arcade')}
          onOpenShop={() => setActiveModal('shop')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'clean' && (
        <CleanModal
          language={lang}
          pet={activePet}
          onBath={handleBath}
          onBrush={handleBrush}
          onRest={handleRest}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'fashion' && (
        <FashionModal
          language={lang}
          pet={activePet}
          fashionInventory={save.fashionInventory}
          onToggleEquip={(itemId) => {
            const item = CLOTHING_MAP[itemId];
            if (!item) return;
            soundEngine.playUiClick();
            commitSaveUpdate((prev) => ({
              ...prev,
              pets: prev.pets.map((p) => {
                if (p.uid !== prev.activePetUid) return p;
                const currently = p.equipped[item.category] === itemId;
                return {
                  ...p,
                  equipped: {
                    ...p.equipped,
                    [item.category]: currently ? undefined : itemId
                  }
                };
              }),
              stats: { ...prev.stats, fashion_equipped: prev.stats.fashion_equipped + 1 }
            }));
          }}
          onRestoreEquipped={(equipped) => {
            soundEngine.playUiClick();
            commitSaveUpdate((prev) => ({
              ...prev,
              pets: prev.pets.map((p) => (p.uid === prev.activePetUid ? { ...p, equipped } : p))
            }));
          }}
          onOpenShop={() => setActiveModal('shop')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'shop' && (
        <ShopModal
          language={lang}
          coins={save.coins}
          fashionInventory={save.fashionInventory}
          toyInventory={save.toyInventory}
          ownedThemes={save.ownedThemes}
          onBuyFood={(id) => {
            const f = FOOD_MAP[id];
            if (!f) return;
            buyWithCoins(
              f.price,
              (prev) => ({
                ...prev,
                foodInventory: { ...prev.foodInventory, [id]: (prev.foodInventory[id] || 0) + 1 },
                discoveredFoods: prev.discoveredFoods.includes(id)
                  ? prev.discoveredFoods
                  : [...prev.discoveredFoods, id]
              }),
              f.name[lang]
            );
          }}
          onBuyFurniture={(id) => {
            const f = FURNITURE_MAP[id];
            if (!f) return;
            buyWithCoins(
              f.price,
              (prev) => ({
                ...prev,
                furnitureInventory: {
                  ...prev.furnitureInventory,
                  [id]: (prev.furnitureInventory[id] || 0) + 1
                },
                discoveredFurniture: prev.discoveredFurniture.includes(id)
                  ? prev.discoveredFurniture
                  : [...prev.discoveredFurniture, id]
              }),
              f.name[lang]
            );
          }}
          onBuyFashion={(id) => {
            const c = CLOTHING_MAP[id];
            if (!c || save.fashionInventory.includes(id)) return;
            buyWithCoins(
              c.price,
              (prev) => ({
                ...prev,
                fashionInventory: [...prev.fashionInventory, id],
                discoveredFashion: prev.discoveredFashion.includes(id)
                  ? prev.discoveredFashion
                  : [...prev.discoveredFashion, id]
              }),
              c.name[lang]
            );
          }}
          onBuyToy={(id) => {
            const toy = TOY_MAP[id];
            if (!toy || save.toyInventory.includes(id)) return;
            buyWithCoins(
              toy.price,
              (prev) => ({
                ...prev,
                toyInventory: [...prev.toyInventory, id],
                discoveredToys: prev.discoveredToys.includes(id)
                  ? prev.discoveredToys
                  : [...prev.discoveredToys, id]
              }),
              toy.name[lang]
            );
          }}
          onBuyTheme={(id) => {
            const th = ROOM_THEMES.find((x) => x.id === id);
            if (!th || save.ownedThemes.includes(id)) return;
            buyWithCoins(
              th.price,
              (prev) =>
                syncActivePetRoomToSave(
                  {
                    ...prev,
                    ownedThemes: [...prev.ownedThemes, id],
                    activeThemeId: id
                  },
                  {
                    themeId: id,
                    wallpaperThemeId: id,
                    floorThemeId: id
                  }
                ),
              th.name[lang]
            );
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'inventory' && (
        <InventoryModal
          save={save}
          onFeed={handleFeed}
          onPlayToy={handlePlayToy}
          onStartDecorate={(furnId) => {
            enterDecorateMode();
            setSelectedPlacementId(furnId);
          }}
          onEquipFashion={(fashionId) => {
            const item = CLOTHING_MAP[fashionId];
            if (!item) return;
            soundEngine.playUiClick();
            commitSaveUpdate((prev) => ({
              ...prev,
              pets: prev.pets.map((p) =>
                p.uid === prev.activePetUid
                  ? { ...p, equipped: { ...p.equipped, [item.category]: fashionId } }
                  : p
              ),
              stats: { ...prev.stats, fashion_equipped: prev.stats.fashion_equipped + 1 }
            }));
            showToast(`${txt.equipped}: ${item.name[lang]}`);
          }}
          onDiscardItem={handleDiscardBagItem}
          onSortBag={() => {
            soundEngine.playUiClick();
            showToast(lang === 'zh' ? '背包物品已整理排序！' : 'Inventory sorted!');
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'more' && (
        <MoreMenuModal
          language={lang}
          onNavigate={(target) => {
            if (target === 'photo') openPhotoMode();
            else setActiveModal(target);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'growth' && (
        <PetGrowthModal
          pet={activePet}
          language={lang}
          onFeedShortcut={() => setActiveModal('feed')}
          onPlayShortcut={() => setActiveModal('play')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'photo' && (
        <PhotoModeModal
          language={lang}
          petName={activePet.nickname}
          previewDataUrl={photoPreviewUrl}
          onSetPose={(pose: PetAnimState) => {
            simRef.current.animState = pose;
            simRef.current.actionLockTimer = 3.0;
            requestAnimationFrame(() => {
              const canvas = roomCanvasRef.current;
              if (canvas) setPhotoPreviewUrl(canvas.toDataURL('image/png'));
            });
          }}
          onCapturePhoto={handlePhotoCapture}
          onOpenAlbum={() => setActiveModal('memories')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'saveload' && (
        <SaveLoadModal
          save={save}
          onLoadData={(loaded) => {
            enterRoomWithBriefLoad(() => {
              setSave(loaded);
              saveToLocalStorage(loaded);
            });
          }}
          onManualSaveAuto={() => saveToLocalStorage(save)}
          onExportSave={() => JSON.stringify(save)}
          onImportSave={(jsonStr) => {
            try {
              const parsed = migrateSaveData(JSON.parse(jsonStr));
              if (!parsed) return false;
              setSave(parsed);
              saveToLocalStorage(parsed);
              return true;
            } catch {
              return false;
            }
          }}
          onShowToast={showToast}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'language' && (
        <LanguageModal
          language={lang}
          onSelect={(newLang) =>
            setSave((prev) => ({ ...prev, settings: { ...prev.settings, language: newLang } }))
          }
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'pets' && (
        <PetCollectionModal
          save={save}
          onSelectPet={(petUid) => {
            const targetPet = save.pets.find((p) => p.uid === petUid);
            if (!targetPet) return;
            soundEngine.playPetHappy();
            setActiveModal(null);
            if (decorateMode) exitDecorateKeep();
            enterRoomWithBriefLoad(
              () => {
                simRef.current = createInitialRoomSimState();
                setSave((prev) => switchActivePetRoom(prev, petUid));
              },
              `${txt.switchingRoomPrefix} ${targetPet.nickname}${txt.roomSuffix}`
            );
          }}
          onAdoptPet={(speciesId, nickname) => {
            const sp = PET_SPECIES_MAP[speciesId];
            if (!sp || save.coins < sp.adoptPrice) return;
            const res = adoptPetWithUniqueRoom(save, speciesId, nickname);
            if (!res) return;
            soundEngine.playAchievement();
            setActiveModal(null);
            if (decorateMode) exitDecorateKeep();
            enterRoomWithBriefLoad(
              () => {
                simRef.current = createInitialRoomSimState();
                commitSaveUpdate(() => res.save);
              },
              `${txt.switchingRoomPrefix} ${nickname}${txt.roomSuffix}`
            );
            showReward({
              title: `${lang === 'zh' ? '欢迎入住新小屋' : 'Welcome to'} ${res.room.roomName[lang]}!`,
              subtitle: `${nickname} (${sp.breed[lang]})`,
              icon: 'paw'
            });
          }}
          onRenamePet={(petUid, nickname) => {
            commitSaveUpdate((prev) => {
              const targetPet = prev.pets.find((p) => p.uid === petUid);
              const baseRoom = targetPet
                ? createUniqueRoomForSpecies(targetPet.speciesId, petUid, nickname)
                : null;
              const existingRoom = prev.roomByPetUid?.[petUid];
              return {
                ...prev,
                pets: prev.pets.map((p) => (p.uid === petUid ? { ...p, nickname } : p)),
                roomByPetUid:
                  existingRoom && baseRoom
                    ? {
                        ...prev.roomByPetUid,
                        [petUid]: { ...existingRoom, roomName: baseRoom.roomName }
                      }
                    : prev.roomByPetUid
              };
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {(activeModal === 'quests' || activeModal === 'achievements') && (
        <QuestsAchievementsModal
          save={save}
          initialTab={questsTab}
          onClaimQuest={(questId) => {
            const q = QUEST_DEFS.find((x) => x.id === questId);
            if (!q || save.claimedQuests.includes(questId)) return;
            soundEngine.playCoin();
            commitSaveUpdate((prev) => {
              const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, q.rewardExp);
              return {
                ...prev,
                playerLevel: pExp.level,
                playerExp: pExp.exp,
                coins: prev.coins + q.rewardCoins,
                eventTokens: prev.eventTokens + q.rewardTokens,
                claimedQuests: [...prev.claimedQuests, questId],
                stats: {
                  ...prev.stats,
                  coins_earned: prev.stats.coins_earned + q.rewardCoins,
                  weekly_coins_earned: prev.stats.weekly_coins_earned + q.rewardCoins
                }
              };
            });
            showReward({
              title: q.title[lang],
              coins: q.rewardCoins,
              gems: q.rewardTokens,
              exp: q.rewardExp,
              icon: 'quests'
            });
          }}
          onClaimAllQuests={() => {
            const list = getClaimableQuests(save);
            if (list.length === 0) return;
            const totalCoins = list.reduce((s, q) => s + q.rewardCoins, 0);
            const totalTokens = list.reduce((s, q) => s + q.rewardTokens, 0);
            const totalExp = list.reduce((s, q) => s + q.rewardExp, 0);
            soundEngine.playAchievement();
            commitSaveUpdate((prev) => {
              const curList = getClaimableQuests(prev);
              if (curList.length === 0) return prev;
              const coinsSum = curList.reduce((s, q) => s + q.rewardCoins, 0);
              const tokensSum = curList.reduce((s, q) => s + q.rewardTokens, 0);
              const expSum = curList.reduce((s, q) => s + q.rewardExp, 0);
              const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, expSum);
              return {
                ...prev,
                playerLevel: pExp.level,
                playerExp: pExp.exp,
                coins: prev.coins + coinsSum,
                eventTokens: prev.eventTokens + tokensSum,
                claimedQuests: [...prev.claimedQuests, ...curList.map((q) => q.id)],
                stats: {
                  ...prev.stats,
                  coins_earned: prev.stats.coins_earned + coinsSum,
                  weekly_coins_earned: prev.stats.weekly_coins_earned + coinsSum
                }
              };
            });
            showReward({
              title:
                lang === 'zh'
                  ? `一键领取了 ${list.length} 项任务奖励！`
                  : `Collected ${list.length} Quest Rewards!`,
              coins: totalCoins,
              gems: totalTokens,
              exp: totalExp,
              icon: 'quests'
            });
          }}
          onClaimAchievement={(achId) => {
            const a = ACHIEVEMENT_DEFS.find((x) => x.id === achId);
            if (!a || save.claimedAchievements.includes(achId)) return;
            soundEngine.playAchievement();
            commitSaveUpdate((prev) => ({
              ...prev,
              coins: prev.coins + a.rewardCoins,
              eventTokens: prev.eventTokens + a.rewardTokens,
              claimedAchievements: [...prev.claimedAchievements, achId],
              stats: {
                ...prev.stats,
                coins_earned: prev.stats.coins_earned + a.rewardCoins,
                weekly_coins_earned: prev.stats.weekly_coins_earned + a.rewardCoins
              }
            }));
            showReward({
              title: a.title[lang],
              coins: a.rewardCoins,
              gems: a.rewardTokens,
              icon: 'trophy'
            });
          }}
          onClaimAllAchievements={() => {
            const list = getClaimableAchievements(save);
            if (list.length === 0) return;
            const totalCoins = list.reduce((s, a) => s + a.rewardCoins, 0);
            const totalTokens = list.reduce((s, a) => s + a.rewardTokens, 0);
            soundEngine.playAchievement();
            commitSaveUpdate((prev) => {
              const curList = getClaimableAchievements(prev);
              if (curList.length === 0) return prev;
              const coinsSum = curList.reduce((s, a) => s + a.rewardCoins, 0);
              const tokensSum = curList.reduce((s, a) => s + a.rewardTokens, 0);
              return {
                ...prev,
                coins: prev.coins + coinsSum,
                eventTokens: prev.eventTokens + tokensSum,
                claimedAchievements: [...prev.claimedAchievements, ...curList.map((a) => a.id)],
                stats: {
                  ...prev.stats,
                  coins_earned: prev.stats.coins_earned + coinsSum,
                  weekly_coins_earned: prev.stats.weekly_coins_earned + coinsSum
                }
              };
            });
            showReward({
              title:
                lang === 'zh'
                  ? `一键领取了 ${list.length} 项成就奖励！`
                  : `Collected ${list.length} Achievement Rewards!`,
              coins: totalCoins,
              gems: totalTokens,
              icon: 'trophy'
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'events' && (
        <EventsModal
          save={save}
          onActivateEvent={(eventId) => {
            soundEngine.playUiClick();
            commitSaveUpdate((prev) => ({
              ...prev,
              activeEventId: eventId,
              stats: eventId
                ? { ...prev.stats, event_participated: prev.stats.event_participated + 1 }
                : prev.stats
            }));
          }}
          onBuyCollectible={(colId, price) => {
            if (save.eventTokens < price || save.collectiblesInventory.includes(colId)) return;
            soundEngine.playCoin();
            commitSaveUpdate((prev) => ({
              ...prev,
              eventTokens: prev.eventTokens - price,
              collectiblesInventory: [...prev.collectiblesInventory, colId]
            }));
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'collection' && (
        <CollectionBookModal
          save={save}
          onClaimMilestone={(milestoneId, rewardCoins) => {
            soundEngine.playAchievement();
            commitSaveUpdate((prev) => ({
              ...prev,
              coins: prev.coins + rewardCoins,
              claimedCollectionMilestones: [...prev.claimedCollectionMilestones, milestoneId],
              stats: { ...prev.stats, coins_earned: prev.stats.coins_earned + rewardCoins }
            }));
            showReward({
              title: lang === 'zh' ? '图鉴里程碑达成！' : 'Collection Milestone!',
              coins: rewardCoins,
              icon: 'star'
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'memories' && (
        <MemoryAlbumModal
          save={save}
          onOpenPhotoMode={openPhotoMode}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'arcade' && (
        <ArcadeHubModal
          language={lang}
          speciesId={activePet.speciesId}
          highScores={save.highScores}
          onCompleteGame={(gameId: MiniGameId, score: number, coins: number, exp: number, won: boolean) => {
            commitSaveUpdate((prev) => {
              const pExp = addPlayerExp(prev.playerLevel, prev.playerExp, exp);
              return {
                ...prev,
                playerLevel: pExp.level,
                playerExp: pExp.exp,
                coins: prev.coins + coins,
                eventTokens: prev.eventTokens + (won ? 5 : 2),
                highScores: {
                  ...prev.highScores,
                  [gameId]: Math.max(prev.highScores[gameId] || 0, score)
                },
                pets: prev.pets.map((p) => {
                  if (p.uid !== prev.activePetUid) return p;
                  const g = addPetGrowthExp(p, exp);
                  return {
                    ...g.pet,
                    needs: {
                      ...p.needs,
                      happiness: clampNeed(p.needs.happiness + 12),
                      energy: clampNeed(p.needs.energy - 8),
                      friendship: clampNeed(p.needs.friendship + 3)
                    }
                  };
                }),
                stats: {
                  ...prev.stats,
                  minigame_played: prev.stats.minigame_played + 1,
                  daily_minigame_played: prev.stats.daily_minigame_played + 1,
                  weekly_minigame_played: prev.stats.weekly_minigame_played + 1,
                  minigame_wins: prev.stats.minigame_wins + (won ? 1 : 0),
                  coins_earned: prev.stats.coins_earned + coins,
                  weekly_coins_earned: prev.stats.weekly_coins_earned + coins
                }
              };
            });
            showReward({
              title: lang === 'zh' ? '小游戏通关奖励！' : 'Mini-Game Rewards!',
              coins,
              gems: won ? 5 : 2,
              exp,
              icon: 'arcade'
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          save={save}
          onUpdateSettings={(patch) =>
            setSave((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
          }
          onRenamePlayer={(name) => setSave((prev) => ({ ...prev, playerName: name }))}
          onOpenLanguageModal={() => setActiveModal('language')}
          onOpenSaveLoadModal={() => setActiveModal('saveload')}
          onResetGame={() => {
            const fresh = createNewSaveData();
            fresh.settings.language = lang;
            setSave(fresh);
            saveToLocalStorage(fresh);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Pause Modal */}
      {shellState === 'paused' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#180a26]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Paused"
        >
          <div className="pixel-panel p-5 w-full max-w-xs text-center space-y-2.5">
            <h2 className="text-lg font-bold text-[#352047]">
              {lang === 'zh' ? '游戏已暂停' : 'Game Paused'}
            </h2>
            <PixelButton
              variant="gold"
              size="md"
              onClick={() => setShellState('playing')}
              className="w-full"
            >
              {lang === 'zh' ? '继续陪伴' : 'Resume'}
            </PixelButton>
            <PixelButton
              variant="blue"
              size="sm"
              onClick={() => {
                setShellState('playing');
                setActiveModal('saveload');
              }}
              className="w-full"
            >
              {txt.saveLoad}
            </PixelButton>
            <PixelButton
              variant="green"
              size="sm"
              onClick={() => {
                setShellState('playing');
                setActiveModal('settings');
              }}
              className="w-full"
            >
              {txt.settings}
            </PixelButton>
            <PixelButton
              variant="cream"
              size="sm"
              onClick={() => {
                saveToLocalStorage(save);
                setShellState('title');
              }}
              className="w-full"
            >
              {lang === 'zh' ? '返回主标题' : 'Title Screen'}
            </PixelButton>
          </div>
        </div>
      )}
    </div>
  );
}
