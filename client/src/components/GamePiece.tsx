import { useState } from "react";
import { motion } from "framer-motion";
import type { Player } from "../lib/gameLogic";

interface GamePieceProps {
  player: Player;
  animate?: boolean;
}

export function GamePiece({ player, animate = true }: GamePieceProps) {
  const [imgError, setImgError] = useState(false);
  const isCapy = player === "capy";
  const src = isCapy ? "/images/capybara.png" : "/images/corgi.png";
  const alt = isCapy ? "Capybara" : "Corgi";
  const fallbackColor = isCapy ? "#ea580c" : "#ca8a04";

  return (
    <motion.div
      initial={animate ? { y: -400 } : false}
      animate={animate ? { y: 0 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="w-full h-full flex items-center justify-center"
    >
      {imgError ? (
        <span style={{ color: fallbackColor, fontFamily: "'Chewy', cursive", fontSize: "0.625rem" }}>
          {isCapy ? "CAPY" : "CORGI"}
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          className={isCapy ? "w-[72%] h-[72%] object-contain" : "w-full h-full object-contain"}
          onError={() => setImgError(true)}
        />
      )}
    </motion.div>
  );
}
