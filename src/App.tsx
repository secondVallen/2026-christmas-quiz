import { useState } from "react";

import HomeScreen from "./components/HomeScreen";

import type { GameState } from "./types/quiz";
import LevelSelect from "./components/LevelSelect";
import QuizScreen from "./components/QuizScreen";

function App() {
  const [currentGameState, setCurrentGameState] = useState<GameState>("home");

  const changeGameState = (nextState: GameState) => {
    setCurrentGameState(nextState);
  };

  return (
    <main className="flex flex-col w-full h-screen justify-center items-center text-slate-50 bg-falling-snow font-vt323 px-2">
      {currentGameState === "home" && (
        <HomeScreen handleStart={changeGameState} />
      )}

      {currentGameState === "levelSelect" && (
        <LevelSelect handleLevelSelect={changeGameState} />
      )}

      {currentGameState === "btsQuiz" && (
        <QuizScreen
          category={currentGameState}
          handleReturn={changeGameState}
        />
      )}

      {currentGameState === "movieQuiz" && (
        <QuizScreen
          category={currentGameState}
          handleReturn={changeGameState}
        />
      )}

      {currentGameState === "englishQuiz" && (
        <QuizScreen
          category={currentGameState}
          handleReturn={changeGameState}
        />
      )}

      {currentGameState === "randomQuiz" && (
        <QuizScreen
          category={currentGameState}
          handleReturn={changeGameState}
        />
      )}
    </main>
  );
}

export default App;
