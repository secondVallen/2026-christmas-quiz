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
            className="border border-slate-200 rounded-2xl w-36 sm:w-60 h-16 cursor-pointer bg-slate-900/65 backdrop-blur-[2px] hover:drop-shadow-sm hover:drop-shadow-slate-600"
            onClick={() => handleLevelSelect(level.gameState)}
          >
            {level.category}
          </button>
        ))}
      </div>
    </section>
  );
}
