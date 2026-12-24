import { levels } from "../data";
import type { GameState } from "../types/quiz";

import { CaretLeftIcon } from "@phosphor-icons/react";

type LevelSelectProps = {
  handleLevelSelect: (nextState: GameState) => void;
};

export default function LevelSelect({ handleLevelSelect }: LevelSelectProps) {
  return (
    <section className="flex flex-col justify-center items-center w-[80%] sm:w-full h-screen text-2xl">
      <button
        type="button"
        className="absolute top-4 left-3 cursor-pointer hover:border-red-800"
        onClick={() => handleLevelSelect("home")}
      >
        <CaretLeftIcon size={32} />
      </button>

      <div className="grid grid-cols-2 gap-6 sm:gap-12">
        {levels.map((level) => (
          <button
            key={level.id}
            type="button"
            className="border border-black rounded-2xl w-40 sm:w-60 h-16 cursor-pointer hover:border-red-800"
            onClick={() => handleLevelSelect(level.gameState)}
          >
            {level.category}
          </button>
        ))}
      </div>
    </section>
  );
}
