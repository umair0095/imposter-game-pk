export interface Pack {
  id: string;
  emoji: string;
  name: string;
  words: string[];
  custom?: boolean;
}

export interface HistoryEntry {
  n: number;
  word: string;
  imposter: string;
  outcome: string;
}

export interface Game {
  round: number;
  scores: number[];
  history: HistoryEntry[];
  packId: string;
  packName: string;
  word: string;
  decoy: string;
  imposters: number[];
  revealIdx: number;
  clueIdx: number;
  phase: 'reveal' | 'clues';
  outcome: 'caught' | 'escaped' | null;
  caught: number | null;
}

export interface Opts {
  imposters: number;
  decoy: boolean;
  hint: boolean;
  steal: boolean;
  clueTimer: boolean;
  clueSecs: number;
  discussTimer: boolean;
  discussSecs: number;
  sound: boolean;
  vibe: boolean;
}

export type Route =
  | 'home'
  | 'how'
  | 'players'
  | 'setupPacks'
  | 'options'
  | 'reveal'
  | 'clues'
  | 'discuss'
  | 'vote'
  | 'result'
  | 'guess'
  | 'scoreboard'
  | 'summary'
  | 'packs'
  | 'packEdit'
  | 'settings'
  | 'about';

export type Vote = number | 'tie' | null;
export type GuessResult = 'correct' | 'wrong' | null;

export interface Draft {
  id: string | null;
  name: string;
  words: string[];
}
