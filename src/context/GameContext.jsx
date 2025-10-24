import { createContext, useRef } from "react";
import { useEffect, useState } from "react";
export const GameContext = createContext(null);
import { nice, wrip } from "../assets/image";
import { cards } from "../assets/image";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));
    [array[i], array[random]] = [array[random], array[i]];
  }

  return array;
}

export default function GlobalGame({ children }) {
  const [gameArray, setGameArray] = useState(shuffle([...cards, ...cards]));
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);
  const [winArr, setWinArr] = useState([]);
  const [mistake, setMistake] = useState(0);
  const [showIt, setShowIt] = useState(false);
  const [winning, setWinning] = useState(false);
  const [playerChoice, setPlayerChoice] = useState(8);
  const newCards = useRef(Array.from(cards));
  const nicer = useRef(null);
  const wirper = useRef(null);
  console.log(newCards.current);
  console.log(cards);

  useEffect(() => {
    newCards.current = [...cards];
    playerChoice !== 8 ? (newCards.current.length = playerChoice) : null;
    setGameArray(shuffle([...newCards.current, ...newCards.current]));
  }, [playerChoice]);

  function Choice(e) {
    console.log(e.currentTarget);
    if (first === null) {
      setFirst(e.currentTarget.dataset.name);
    } else if (second === null) {
      setSecond(e.currentTarget.dataset.name);
    } else {
      return;
    }
  }
  useEffect(() => {
    if (first !== null && second !== null) check();
  }, [second]);

  function check() {
    if (first === second) {
      setWinArr((pre) => [...pre, first]);
      console.log("TRUE");
      nicer.current.play();
      setTimeout(() => {
        setFirst(null);
        setSecond(null);
      }, 500);
    } else {
      console.log("FALSE");
      setTimeout(() => {
        wirper.current.play();
      }, 500);
      setTimeout(() => {
        setFirst(null);
        setSecond(null);
      }, 900);
      setMistake((pre) => pre + 1);
    }
  }

  function resetGame() {
    setGameArray(shuffle([...cards, ...cards]));
    setFirst(null);
    setSecond(null);
    setMistake(0);
    setShowIt(false);
    setWinArr([]);
    setWinning(false);
  }

  useEffect(() => {
    winArr.length === newCards.current.length ? setWinning(true) : null;
  }, [winArr]);
  return (
    <GameContext.Provider
      value={{
        resetGame,
        first,
        setFirst,
        second,
        setSecond,
        playerChoice,
        setPlayerChoice,
        Choice,
        winArr,
        mistake,
        setMistake,
        showIt,
        setShowIt,
        gameArray,
        setGameArray,
        cards,
        winning,
        setWinning,
      }}
    >
      {children}
      <audio ref={nicer} src={nice} />
      <audio ref={wirper} src={wrip} />
    </GameContext.Provider>
  );
}
