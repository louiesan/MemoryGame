import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { Repeat2, Dices } from "lucide-react";

export default function Header() {
  const { mistake, setShowIt, resetGame } = useContext(GameContext);
  return (
    <header className="w-xs sm:w-lg bg-amber-300 rounded-md flex justify-between items-center p-2.5">
      <h1 className="text-sm sm:text-lg text-gray-600 font-bold capitalize">
        Memory Game
      </h1>
      <div className="text-gray-600 font-bold capitalize flex w-fit h-fit items-center justify-center gap-1.5">
        <button
          onClick={resetGame}
          className="bg-white rounded-md cursor-pointer w-6 h-6 flex items-center justify-center hover:bg-black transition-all duration-300 ease-in"
        >
          <Repeat2 size={20} />
        </button>
        <button
          onClick={() => setShowIt(true)}
          className="bg-white rounded-md cursor-pointer w-6 h-6 flex items-center justify-center hover:bg-black transition-all duration-300 ease-in"
        >
          <Dices size={20} />
        </button>
        <h1 className="text-xs sm:text-base">Wrong Attemtps: {mistake}</h1>
      </div>
    </header>
  );
}
