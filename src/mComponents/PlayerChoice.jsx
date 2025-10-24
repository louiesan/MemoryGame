import { useContext } from "react";
import { GameContext } from "../context/GameContext";

export default function PlayerSelection() {
  const { setPlayerChoice, setShowIt } = useContext(GameContext);

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-fit h-fit rounded-md p-2.5 flex flex-col bg-amber-300 drop-shadow-md drop-shadow-black justify-start items-center gap-2.5">
      <h1 className="bg-white p-2.5 rounded-md shadow-black shadow-md text-center font-[system-ui] font-bold">
        Please Select The Card's Number
      </h1>
      <div className="w-full h-fit flex flex-wrap justify-around items-center gap-2.5">
        <div
          onClick={() => {
            setPlayerChoice(8);
            setShowIt(false);
          }}
          className="w-36 h-fit p-2.5 rounded-md bg-amber-200 shadow-gray-800 shadow-sm text-center text-gray-500 cursor-pointer font-bold hover:text-blue-300 transition-all ease-in-out duration-500"
        >
          <h1>Hard</h1>
          <p>8x2</p>
        </div>
        <div
          onClick={() => {
            setPlayerChoice(4);
            setShowIt(false);
          }}
          className="w-36 h-fit p-2.5 rounded-md bg-amber-200 shadow-gray-800 shadow-sm text-center text-gray-500 cursor-pointer font-bold hover:text-blue-300 transition-all ease-in-out duration-500"
        >
          <h1>Medium</h1>
          <p>4x2</p>
        </div>
        <div
          onClick={() => {
            setPlayerChoice(2);
            setShowIt(false);
          }}
          className="w-36 h-fit p-2.5 rounded-md bg-amber-200 shadow-gray-800 shadow-sm text-center text-gray-500 cursor-pointer font-bold hover:text-blue-300 transition-all ease-in-out duration-500"
        >
          <h1>easy</h1>
          <p>2x2</p>
        </div>
      </div>
      <button
        onClick={() => setShowIt(false)}
        className="px-2.5 py-1.5 rounded-md cursor-pointer text-black bg-white font-bold hover:text-black hover:bg-amber-300 transition-all duration-300 ease-in-out"
      >
        Cancel
      </button>
    </div>
  );
}
