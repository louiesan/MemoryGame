import { useContext } from "react";

import Card from "./CardCompo";
import { GameContext } from "../context/GameContext";

export default function Container() {
  const { gameArray } = useContext(GameContext);
  return (
    <div className="w-xs h-96 sm:w-lg  p-2.5 rounded-md bg-amber-300 grid grid-cols-4 items-center justify-center gap-2.5">
      {gameArray.map((e, i) => (
        <Card key={i} game={e} />
      ))}
    </div>
  );
}
