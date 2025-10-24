import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { cheering, winner } from "../assets/image";

export default function Winner() {
  const { mistake, resetGame } = useContext(GameContext);
  return (
    <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-2.5 w-xs h-fit rounded-md flex flex-col justify-center gap-2.5 items-center bg-orange-400">
      <div className="relative w-40 h-40 border border-white rounded-full flex justify-center items-center overflow-hidden">
        <img
          className=" absolute top-[40%] left-[40%] -translate-x-1/2 -translate-y-1/2"
          src={winner}
          alt="cheerGif"
        />
      </div>
      <h1 className="text-xl font-bold font-[system-ui] text-white">
        You've Won !
      </h1>
      <p className="text-gray-600 font-bold font-[system-ui]">
        with {mistake} mistakes
      </p>
      <button
        onClick={resetGame}
        className="relative cursor-pointer font-bold font-[system-ui] opacity-90 hover:opacity-100 transition-opacity  rounded-md bg-linear-to-l py-1.5 px-2.5 from-orange-300 to-[#dc98fd] active:scale-95"
      >
        Play Again
      </button>
      <audio src={cheering} autoPlay />
    </div>
  );
}
