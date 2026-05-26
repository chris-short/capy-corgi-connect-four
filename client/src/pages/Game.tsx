import { GamePiece } from "../components/GamePiece";

export default function Game() {
  return (
    <div className="flex gap-4 p-8">
      <div className="w-16 h-16"><GamePiece player="capy" /></div>
      <div className="w-16 h-16"><GamePiece player="corgi" /></div>
    </div>
  );
}
