import { useContext } from "react";
import Container from "./mComponents/Container";
import Header from "./mComponents/Header";
import { GameContext } from "./context/GameContext";
import PlayerSelection from "./mComponents/PlayerChoice";
import Confetti from "react-confetti";
import Winner from "./mComponents/Winner";

function App() {
  const { showIt, winning } = useContext(GameContext);
  const style = {
    filter: "blur(10px)",
    pointerEvents: "none",
  };
  return (
    <>
      {showIt && <PlayerSelection />}
      {winning && (
        <>
          <Winner />
          <Confetti wind={0} gravity={0.2} numberOfPieces={500} />
        </>
      )}
      <div
        style={showIt || winning ? style : null}
        className="max-w-xl flex flex-col gap-1.5 transition-all duration-300 ease-in-out"
      >
        <Header />
        <Container />
      </div>
    </>
  );
}

export default App;
