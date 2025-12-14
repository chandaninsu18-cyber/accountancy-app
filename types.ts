export interface Option {
  text: string;
  correct: boolean;
}

export interface Question {
  question: string;
  options: Option[];
  explanation: string;
}

export interface Player {
  id: 1 | 2;
  name: string;
  score: number;
  avatarColor: string;
  skipsRemaining: number;
}

export type GameStatus = 'setup' | 'playing' | 'finished';

export type TurnState = 'player1' | 'player2' | 'reveal';

export interface GameState {
  status: GameStatus;
  players: {
    1: Player;
    2: Player;
  };
  currentQuestionIndex: number;
  turn: TurnState;
  p1Answer: number | null;
  p2Answer: number | null;
  timeRemaining: number;
}