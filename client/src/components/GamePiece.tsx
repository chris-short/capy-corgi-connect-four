import { motion } from "framer-motion";
import type { Player } from "../lib/gameLogic";

interface GamePieceProps {
  player: Player;
  animate?: boolean;
}

export function GamePiece({ player, animate = true }: GamePieceProps) {
  const isCapy = player === "capy";
  const src = isCapy ? "/images/capybara.png" : "/images/corgi.png";
  const alt = isCapy ? "Capybara" : "Corgi";
  const fallbackColor = isCapy ? "#ea580c" : "#ca8a04";

  return (
    <motion.div
      initial={animate ? { y: -400 } : false}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="w-full h-full flex items-center justify-center"
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain"
        onError={(e) => {
          const el = e.currentTarget;
          el.style.display = "none";
          const parent = el.parentElement;
          if (parent) {
            parent.style.color = fallbackColor;
            parent.style.fontFamily = "'Chewy', cursive";
            parent.style.fontSize = "0.625rem";
            parent.innerText = isCapy ? "CAPY" : "CORGI";
          }
        }}
      />
    </motion.div>
  );
}
