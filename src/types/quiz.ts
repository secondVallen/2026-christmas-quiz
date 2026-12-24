export type GameState = "home" | "levelSelect" | "";

export type Level = {
  category: string;
  gameState: GameState;
};
