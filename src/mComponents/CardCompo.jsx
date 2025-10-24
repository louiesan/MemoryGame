import { useContext, useEffect, useState } from "react";
import { pawprint } from "../assets/image";
import { GameContext } from "../context/GameContext";

export default function Card({ game }) {
  const { Choice, first, second, winArr } = useContext(GameContext);
  const [flipped, setFlipped] = useState(false);
  const index = winArr.findIndex((e) => e === game.name);
  const isFlipped = {
    transform: flipped || index !== -1 ? "rotateY(180deg)" : "",
    pointerEvents: (first && second) || index !== -1 ? "none" : "auto",
  };

  useEffect(() => {
    if (first !== null && second !== null) {
      setTimeout(() => setFlipped(false), 600);
    }
  }, [second]);

  return (
    <div
      onClick={(e) => {
        !flipped ? Choice(e) : null;
        setFlipped(true);
      }}
      data-name={game.name}
      style={isFlipped}
      className="relative w-full cursor-pointer h-full rounded-md bg-white/80 transform-3d perspective-distant transition-all duration-500 ease-in-out"
    >
      <div className="absolute inset-0 w-full h-full flex items-center justify-center">
        <img
          className="w-14 sm:w-20 select-none"
          src={pawprint}
          alt="animalLogo"
        />
      </div>
      <div className="absolute inset-0 w-full h-full rounded-md rotate-y-180 backface-hidden bg-white text-white flex items-center justify-center">
        <img className="w-14 sm:w-20" src={game.img} alt={game.name} />
      </div>
    </div>
  );
}
