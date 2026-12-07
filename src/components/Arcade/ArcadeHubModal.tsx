import React, { useState } from 'react';
import { t } from '../../i18n/translations';
import { Language, MiniGameId } from '../../types/game';
import { ModalShell } from '../Modals/ModalShell';
import { PixelSprite } from '../PixelSprite';
import { PixelButton } from '../ui/PixelUI';
import { MINI_GAMES, PlayableMiniGame } from './MiniGames';

interface ArcadeHubModalProps {
  language: Language;
  speciesId: string;
  highScores: Record<MiniGameId, number>;
  onCompleteGame: (gameId: MiniGameId, score: number, coins: number, exp: number, won: boolean) => void;
  onClose: () => void;
}

const GAME_ICON: Record<MiniGameId, string> = {
  food_catch: 'feed',
  ball_catch: 'play',
  memory_match: 'quests',
  jump_challenge: 'star',
  fishing: 'clean',
  garden_match: 'growth',
  pet_racing: 'paw',
  rhythm_tap: 'arcade'
};

export const ArcadeHubModal: React.FC<ArcadeHubModalProps> = ({
  language,
  speciesId,
  highScores,
  onCompleteGame,
  onClose
}) => {
  const txt = t(language);
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);

  return (
    <ModalShell title={txt.minigames} icon="arcade" onClose={onClose} maxWidthClass="max-w-3xl">
      {activeGame ? (
        <PlayableMiniGame
          gameId={activeGame}
          speciesId={speciesId}
          language={language}
          highScore={highScores[activeGame] || 0}
          onFinish={(score, coins, exp, won) => onCompleteGame(activeGame, score, coins, exp, won)}
          onExit={() => setActiveGame(null)}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {MINI_GAMES.map((game) => (
            <div key={game.id} className="pixel-card p-3 flex flex-col justify-between gap-2 text-center">
              <div
                className="w-full h-20 rounded-md border-2 border-[#3a2449] flex items-center justify-center gap-1.5 relative overflow-hidden"
                style={{ backgroundColor: game.color }}
              >
                <PixelSprite kind="pet" id={speciesId} size={46} alt={game.title[language]} />
                <div className="w-7 h-7 rounded bg-white/80 border border-[#3a2449] flex items-center justify-center">
                  <PixelSprite kind="ui" id={GAME_ICON[game.id]} size={18} alt="Icon" />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-[#352047]">{game.title[language]}</div>
                <div className="text-[11px] font-bold text-[#7d59a8] tabular-nums mt-0.5">
                  {txt.highScore}: {highScores[game.id] || 0}
                </div>
              </div>
              <PixelButton
                variant="gold"
                size="xs"
                data-game={game.id}
                onClick={() => setActiveGame(game.id)}
                className="w-full"
              >
                ▶ {txt.startGame}
              </PixelButton>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
};
