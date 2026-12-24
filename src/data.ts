import type { Level } from "./types/quiz";

export const levels: Level[] = [
  {
    id: 1,
    category: "BTS",
    gameState: "btsQuiz",
    questions: [
      {
        id: 1,
        question: "Which of these songs is on same album as 'BTS Cypher 4'?",
        options: [
          "Silver Spoon",
          "21st Century Girl",
          "Pied Piper",
          "Magic Shop",
        ],
        answer: 1,
      },
      {
        id: 2,
        question: "Which of these songs has the longest duration?",
        options: ["NORMAL", "FAKE LOVE", "Boy With Luv", "Spring Day"],
        proof: ["3:01", "4:02", "3:49", "4:34"],
        answer: 3,
      },
      {
        id: 3,
        question: "Who shares the same zodiac sign as Jungkook?",
        options: ["Jimin", "Taehyung", "Jin", "Namjoon"],
        proof: ["Libra", "Capricorn", "Sagittarius", "Virgo"],
        answer: 3,
      },
      {
        id: 4,
        question:
          "As of Dec 24, 2026, how many songs are in your 'bts' playlist on Spotify?",
        options: ["318", "321", "325", "328"],
        answer: 2,
      },
      {
        id: 5,
        question:
          "Which of these cities did BTS not perform in during their 'Love Yourself' world tour?",
        options: ["Kuala Lumpur", "Paris", "Chicago", "Fukuoka"],
        answer: 0,
      },
      {
        id: 6,
        question: "How many songs are in the album 'ARIRANG'?",
        options: ["12", "13", "14", "15"],
        answer: 2,
      },
      {
        id: 7,
        question: "Which of these is not an existing remix of 'My Universe'?",
        options: [
          "Galantis Remix",
          "Cheat Codes Remix",
          "David Guetta Remix",
          "SUGA's Remix",
        ],
        answer: 1,
      },
      {
        id: 8,
        question:
          "Which of these songs is not written entirely in capital letters in their albums?",
        options: ["i need u", "mic drop", "run", "home"],
        answer: 1,
      },
      {
        id: 9,
        question:
          "Which of these members stands at the back row in 'ARIRANG' album cover?",
        options: ["Taehyung", "Jin", "Jungkook", "RM"],
        answer: 0,
      },
      {
        id: 10,
        question:
          "Who stands in the center in BTS's profile picture on Spotify?",
        options: ["RM", "Jungkook", "Suga", "Jimin"],
        answer: 3,
      },
    ],
  },
  { id: 2, category: "Movies", gameState: "", questions: [] },
  { id: 3, category: "Category 3", gameState: "", questions: [] },
  { id: 4, category: "Category 4", gameState: "", questions: [] },
];
