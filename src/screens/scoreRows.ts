import type { Game } from '../types';

export interface ScoreRow {
  name: string;
  score: number;
  rank: number;
  leader: boolean;
}

export function scoreRows(players: string[], game: Game | null): ScoreRow[] {
  if (!game) return [];
  const rows = players.map((n, i) => ({ name: n, score: game.scores[i] || 0 }));
  rows.sort((a, b) => b.score - a.score);
  return rows.map((r, i) => ({ ...r, rank: i + 1, leader: i === 0 }));
}
