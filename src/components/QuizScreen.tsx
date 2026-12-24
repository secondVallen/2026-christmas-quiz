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
      <section className="space-y-10">
        <h1 className="text-2xl">Quiz Complete!</h1>
        <p>
          Final Score: {score} / {currentLevel.questions.length}
        </p>
        <button type="button" onClick={() => handleReturn("home")}>
          Return
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-10">
      <h1 className="text-2xl">{currentQuestion.question}</h1>
      <div className="grid grid-cols-2 gap-5">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => evaluateAnswer(index)}
            className="border border-black rounded-2xl px-6 py-4"
          >
            {option}
          </button>
        ))}
      </div>
      <p>{score}</p>

      {isAnswered && (
        <button type="button" onClick={handleNext}>
          {currentQuestionIndex === currentLevel.questions.length
            ? "See score"
            : "Next"}
        </button>
      )}
    </section>
  );
}
