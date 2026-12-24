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
  {
    id: 2,
    category: "Movies",
    gameState: "movieQuiz",
    questions: [
      {
        id: 1,
        question: "Which of these movies is not on your Letterboxd watchlist?",
        options: ["Wonder", "Asteroid City", "The Farewell", "The Weather Man"],
        answer: 3,
      },
      {
        id: 2,
        question: "Which of these movies do you not 'like' on Letterboxd?",
        options: [
          "The Avengers",
          "Interstellar",
          "Eternity",
          "How to Train Your Dragon 2",
        ],
        answer: 3,
      },
      {
        id: 3,
        question: "Who is the director of 'The Parades'?",
        options: [
          "Takahiro Miki",
          "Michihito Fujii",
          "Hirokazu Koreeda",
          "Hayao Miyazaki",
        ],
        answer: 1,
      },
      {
        id: 4,
        question: "Which of these characters is not from 'Your Name'?",
        options: [
          "Hina Amano",
          "Taki Tachibana",
          "Miki Okudera",
          "Mitsuha Miyamizu",
        ],
        answer: 0,
      },
      {
        id: 5,
        question: "When was High School Musical 3 released?",
        options: ["2006", "2007", "2008", "2009"],
        answer: 2,
      },
      {
        id: 6,
        question: "Which of these is not directed by Michihito Fujii?",
        options: [
          "The Last 10 Years",
          "The Brightest Roof in the Universe",
          "Even If This Love Disappears Tonight",
          "18x2 Beyond Youthful Days",
        ],
        answer: 2,
      },
      {
        id: 7,
        question: "Which of these did you rate over 3 stars on Letterboxd?",
        options: [
          "Elemental",
          "Wish",
          "Wicked: For Good",
          "Captain America: Brave New World",
        ],
        answer: 0,
      },
      {
        id: 8,
        question: "Which of these movies is Chris Evans not a part of?",
        options: [
          "Spider-Man: Far From Home",
          "Knives Out",
          "Materialists",
          "Deadpool & Wolverine",
        ],
        answer: 0,
      },
      {
        id: 9,
        question: "Which of these movies was not released in 2020?",
        options: ["Dolittle", "Dear Evan Hansen", "Mulan", "Wonder Woman 1984"],
        answer: 1,
      },
      {
        id: 10,
        question:
          "Who among these did not appear in the spectacularly groundbreaking Movie of the Decade nominee, 'Happily Never After'?",
        options: ["Jane", "Noah", "Jaewon", "Joseph"],
        answer: 3,
      },
    ],
  },
  {
    id: 3,
    category: "English",
    gameState: "englishQuiz",
    questions: [
      {
        id: 1,
        question: "Which of these is not a synonym of 'reveal'?",
        options: ["Disclose", "Divulge", "Embellish", "Uncover"],
        answer: 2,
      },
      {
        id: 2,
        question:
          "Which of these words can have more than one (unrelated) meaning?",
        options: ["Rose", "Tear", "Bat", "Keg"],
        answer: 3,
      },
      {
        id: 3,
        question:
          "Which of these animals do you not add '-s' to for its plural form?",
        options: ["Anteater", "Deer", "Marmot", "Nightingale"],
        answer: 1,
      },
      {
        id: 4,
        question: "Which of these means 'you' in archaic English?",
        options: ["Thou", "Thine", "Thy", "Yonder"],
        answer: 0,
      },
      {
        id: 5,
        question: "Which of these expressions is considered positive?",
        options: ["Perturbing", "Repulsive", "Laudable", "Inauspicious"],
        answer: 2,
      },
      {
        id: 6,
        question:
          "Which of these words should not have their first letter written in capital letter in a title (except if it's at the start)?",
        options: ["Is", "For", "My", "She"],
        answer: 1,
      },
      {
        id: 7,
        question: "Which of these idioms does not mean 'to get angry'?",
        options: [
          "Fly off the handle",
          "Blow a gasket",
          "Lose one's temper",
          "Throw in the towel",
        ],
        answer: 3,
      },
      {
        id: 8,
        question: "Which of these words did not start out as an acronym?",
        options: ["Rover", "Laser", "Scuba", "Radar"],
        answer: 0,
      },
      {
        id: 9,
        question: "Which of these is spelled correctly?",
        options: ["Posession", "Possesion", "Possession", "Posesion"],
        answer: 2,
      },
      {
        id: 10,
        question: "Which of these is not a loan word?",
        options: ["Angst", "Tortilla", "Entrepeneur", "Contact"],
        answer: 3,
      },
    ],
  },
  { id: 4, category: "Category 4", gameState: "", questions: [] },
];
