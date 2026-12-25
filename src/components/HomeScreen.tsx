import type { GameState } from "../types/quiz";

type HomeScreenProps = {
  handleStart: (nextState: GameState) => void;
};

export default function HomeScreen({ handleStart }: HomeScreenProps) {
  return (
    <section className="flex flex-col justify-center items-center text-center w-full h-screen">
      <div className="flex flex-col justify-center items-center gap-36">
        <h1 className="text-7xl font-bold font-heading">A Christmas Quiz!</h1>
        <button
          type="button"
          className="border border-slate-200 px-6 py-4 text-4xl cursor-pointer bg-slate-900/65 backdrop-blur-[2px] hover:drop-shadow-sm hover:drop-shadow-slate-600 motion-safe:animate-float"
          onClick={() => handleStart("levelSelect")}
        >
          Start
        </button>
      </div>
    </section>
  );
}
