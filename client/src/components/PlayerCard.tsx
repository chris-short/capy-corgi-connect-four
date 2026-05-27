import { cn } from "../lib/utils";
import { GamePiece } from "./GamePiece";
import type { Player } from "../lib/gameLogic";

interface PlayerCardProps {
  player: Player;
  isActive: boolean;
  isWinner?: boolean;
}

export function PlayerCard({ player, isActive, isWinner }: PlayerCardProps) {
  const isCapy = player === "capy";
  const name = isCapy ? "Capybara" : "Corgi";

  return (
    <div
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "relative p-4 rounded-2xl border-2 transition-all duration-300 w-32 md:w-40 flex flex-col items-center gap-3 bg-white shadow-sm",
        isActive &&
          isCapy &&
          "border-orange-500 ring-2 ring-orange-500/20 shadow-lg scale-105",
        isActive &&
          !isCapy &&
          "border-yellow-400 ring-2 ring-yellow-400/20 shadow-lg scale-105",
        !isActive && "border-transparent opacity-60 grayscale-[50%]",
        isWinner &&
          "ring-4 ring-green-400 bg-green-50 animate-bounce border-transparent"
      )}
    >
      <div className="w-16 h-16 md:w-20 md:h-20 relative">
        <GamePiece player={player} animate={false} />

        {isActive && !isWinner && (
          <span
            className="absolute -top-2 -right-2 flex h-4 w-4"
            aria-hidden="true"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500" />
          </span>
        )}
      </div>

      <div className="text-center">
        <p className="font-chewy text-lg md:text-xl leading-none mb-1">
          {name}
        </p>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {isWinner ? "Winner!" : isActive ? "Your turn" : "Waiting"}
        </p>
      </div>
    </div>
  );
}
