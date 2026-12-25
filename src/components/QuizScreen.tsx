import { useState } from "react";
import { levels } from "../data";
import type { GameState } from "../types/quiz";

type QuizScreenProps = {
  category: string;
  handleReturn: (nextState: GameState) => void;
};

export default function QuizScreen({
  category,
  handleReturn,
}: QuizScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(1);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentLevel = levels.find((level) => level.gameState === category);

  if (!currentLevel) {
    return <section>Category not found.</section>;
  }

  const currentQuestion = currentLevel.questions[currentQuestionIndex];

  const handleNext = () => {
    if (!isAnswered) return;

    setCurrentQuestionIndex((prev) => prev + 1);
    setIsAnswered(false);
  };

  const evaluateAnswer = (answerIndex: number) => {
    if (currentQuestion.answer === answerIndex) setScore((prev) => prev + 1);
    setIsAnswered(true);
  };

  if (currentQuestionIndex === currentLevel.questions.length) {
    return (
      <section className="flex flex-col items-center text-center space-y-10">
        <h1 className="text-4xl">Quiz Complete!</h1>
        <p className="text-2xl">
          Final Score: {score} / {currentLevel.questions.length}
        </p>
        <button
          type="button"
          onClick={() => handleReturn("home")}
          className="text-3xl cursor-pointer hover:drop-shadow-xl hover:drop-shadow-slate-400"
        >
          Return
        </button>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center text-center space-y-10 w-[80%] sm:w-full">
      <h1 className="text-4xl">{currentQuestion.question}</h1>
      <div className="grid grid-cols-2 auto-rows-fr gap-5 text-2xl">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => evaluateAnswer(index)}
            className={`min-w-20 sm:min-w-[15rem] border border-slate-200 rounded-2xl px-3 py-2 sm:px-6 sm:py-4 cursor-pointer ${
              !isAnswered
                ? "bg-slate-900/65 backdrop-blur-[2px] hover:drop-shadow-sm hover:drop-shadow-slate-600"
                : index === currentQuestion.answer
                  ? "bg-green-800/70"
                  : "bg-red-800/70"
            }`}
            disabled={isAnswered}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleNext}
        className={`${!isAnswered && "invisible"} flex flex-0 text-3xl hover:drop-shadow-xl hover:drop-shadow-slate-400`}
      >
        {currentQuestionIndex === currentLevel.questions.length
          ? "See score"
          : "Next"}
      </button>
    </section>
  );
}
