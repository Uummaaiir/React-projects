
import  { useState } from "react";
import StartGames from "./components/StartGames";
import GamePlay from "./components/GamePlay"; // make sure this file exists

function App() {
  const [isGameStarted, setIsGameStarted] = useState( false);

  const toggleGamePlay = () => {
    setIsGameStarted(prev => !prev);
  };

  return (
    <>
      {isGameStarted ? (<GamePlay />) : (<StartGames toggle={toggleGamePlay} />)}
    </>
  );
}

export default App;

