import { PlayerCard } from "../components/PlayerCard";

export default function Game() {
  return (
    <div className="flex gap-8 p-8">
      <PlayerCard player="capy" isActive={true} />
      <PlayerCard player="corgi" isActive={false} />
    </div>
  );
}
