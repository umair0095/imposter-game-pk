import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { DEFAULT_PACKS } from './data/packs';
import type { Draft, Game, GuessResult, Opts, Pack, Route, Vote } from './types';

interface State {
  // persisted
  players: string[];
  custom: Pack[];
  disabled: string[];
  selected: string[];
  opts: Opts;
  game: Game | null;

  // ephemeral
  route: Route;
  gate: 'closed' | 'open';
  vote: Vote;
  guessPick: string | null;
  guessResult: GuessResult;
  timeLeft: number;
  running: boolean;
  peek: string | null;
  draft: Draft | null;
  pasteText: string;
  draftWord: string;
  newName: string;
  confirmReset: boolean;
}

interface Actions {
  allPacks: () => Pack[];
  enabledPacks: () => Pack[];

  go: (r: Route) => void;
  set: (patch: Partial<State>) => void;

  // setup
  setNewName: (v: string) => void;
  addPlayerNamed: (name: string) => void;
  renamePlayer: (i: number, name: string) => void;
  removePlayer: (i: number) => void;
  movePlayer: (i: number, dir: -1 | 1) => void;
  toPacks: () => void;
  togglePackSelect: (id: string) => void;
  toOptions: () => void;
  setOpt: <K extends keyof Opts>(key: K, value: Opts[K]) => void;

  // round engine
  startRound: () => void;
  nextRound: () => void;
  revealRole: () => void;
  hideRole: () => void;
  nextClue: () => void;
  toDiscuss: () => void;
  toVote: () => void;
  toggleTimer: () => void;
  addTime: () => void;
  tickTimer: () => void;
  pickVote: (v: Vote) => void;
  confirmVote: () => void;
  afterResult: () => void;
  submitGuess: () => void;
  afterGuess: () => void;
  advance: () => void;
  endGame: () => void;

  // packs library / editor
  togglePackEnabled: (id: string) => void;
  peekPack: (id: string) => void;
  editPack: (p: Pack) => void;
  deletePack: (id: string) => void;
  newPack: () => void;
  setDraftName: (v: string) => void;
  setDraftWord: (v: string) => void;
  addDraftWord: () => void;
  removeDraftWord: (i: number) => void;
  setPaste: (v: string) => void;
  importPaste: () => void;
  saveDraft: () => void;

  // settings
  resetAll: () => void;

  share: () => void;
}

const DEFAULT_OPTS: Opts = {
  imposters: 1,
  decoy: false,
  hint: true,
  steal: true,
  clueTimer: false,
  clueSecs: 30,
  discussTimer: true,
  discussSecs: 90,
  sound: true,
  vibe: true,
};

export const useStore = create<State & Actions>()(
  persist(
    (setState, getState) => ({
      // ----- initial state
      players: ['Ali', 'Sara', 'Bilal'],
      custom: [],
      disabled: [],
      selected: ['dramas', 'food'],
      opts: { ...DEFAULT_OPTS },
      game: null,

      route: 'home',
      gate: 'closed',
      vote: null,
      guessPick: null,
      guessResult: null,
      timeLeft: 0,
      running: false,
      peek: null,
      draft: null,
      pasteText: '',
      draftWord: '',
      newName: '',
      confirmReset: false,

      // ----- helpers
      allPacks: () => DEFAULT_PACKS.concat(getState().custom),
      enabledPacks: () =>
        getState().allPacks().filter((p) => !getState().disabled.includes(p.id)),

      go: (r) => setState({ route: r, confirmReset: false }),
      set: (patch) => setState(patch),

      // ----- setup
      setNewName: (v) => setState({ newName: v }),
      addPlayerNamed: (name) => {
        const n = (name || '').trim();
        const s = getState();
        if (!n || s.players.length >= 15) return;
        setState({ players: s.players.concat(n), newName: '' });
      },
      renamePlayer: (i, name) =>
        setState((s) => ({ players: s.players.map((x, j) => (j === i ? name : x)) })),
      removePlayer: (i) =>
        setState((s) => ({ players: s.players.filter((_, j) => j !== i) })),
      movePlayer: (i, dir) =>
        setState((s) => {
          const a = s.players.slice();
          const j = i + dir;
          if (j < 0 || j >= a.length) return {};
          const t = a[j];
          a[j] = a[i];
          a[i] = t;
          return { players: a };
        }),
      toPacks: () => {
        const s = getState();
        if (s.players.length >= 3 && !s.players.some((n) => !n.trim()))
          setState({ route: 'setupPacks' });
      },
      togglePackSelect: (id) =>
        setState((s) => ({
          selected: s.selected.includes(id)
            ? s.selected.filter((x) => x !== id)
            : s.selected.concat(id),
        })),
      toOptions: () => {
        if (getState().selected.length) setState({ route: 'options' });
      },
      setOpt: (key, value) =>
        setState((s) => ({ opts: { ...s.opts, [key]: value } })),

      // ----- round engine
      startRound: () => {
        const s = getState();
        if (s.players.length < 3 || !s.selected.length) return;
        const game = buildRound(s);
        setState({
          route: 'reveal',
          game,
          gate: 'closed',
          vote: null,
          guessPick: null,
          guessResult: null,
        });
      },
      nextRound: () => {
        const game = buildRound(getState());
        setState({
          route: 'reveal',
          game,
          gate: 'closed',
          vote: null,
          guessPick: null,
          guessResult: null,
        });
      },
      revealRole: () => setState({ gate: 'open' }),
      hideRole: () => {
        const s = getState();
        const g = s.game!;
        if (g.revealIdx + 1 >= s.players.length) {
          setState({
            route: 'clues',
            gate: 'closed',
            timeLeft: s.opts.clueSecs,
            running: s.opts.clueTimer,
            game: { ...g, revealIdx: g.revealIdx + 1, phase: 'clues' },
          });
        } else {
          setState({ gate: 'closed', game: { ...g, revealIdx: g.revealIdx + 1 } });
        }
      },
      nextClue: () => {
        const s = getState();
        const g = s.game!;
        const last = g.clueIdx + 1 >= s.players.length;
        setState({
          game: { ...g, clueIdx: last ? g.clueIdx : g.clueIdx + 1 },
          timeLeft: s.opts.clueSecs,
          running: s.opts.clueTimer,
        });
      },
      toDiscuss: () => {
        const s = getState();
        const g = s.game;
        if (g && g.clueIdx >= s.players.length - 1)
          setState({
            route: s.opts.discussTimer ? 'discuss' : 'vote',
            timeLeft: s.opts.discussSecs,
            running: s.opts.discussTimer,
          });
      },
      toVote: () => setState({ route: 'vote', running: false }),
      toggleTimer: () => setState((s) => ({ running: !s.running })),
      addTime: () => setState((s) => ({ timeLeft: s.timeLeft + 30 })),
      tickTimer: () =>
        setState((s) =>
          s.running && s.timeLeft > 0 ? { timeLeft: s.timeLeft - 1 } : {},
        ),
      pickVote: (v) => setState({ vote: v }),
      confirmVote: () => {
        const s = getState();
        const g = s.game!;
        const v = s.vote;
        if (v === null) return;
        const caught = v !== 'tie' && g.imposters.includes(v);
        const outcome: 'caught' | 'escaped' = caught ? 'caught' : 'escaped';
        const scores = g.scores.slice();
        const history = g.history.slice();
        // When steal is on and the imposter is caught, scoring + history are
        // resolved on the steal screen. Otherwise resolve them here.
        const resolveNow = !caught || !s.opts.steal;
        if (!caught) {
          g.imposters.forEach((i) => {
            scores[i] += 2;
          });
          history.push({
            n: g.round,
            word: g.word,
            imposter: g.imposters.map((i) => s.players[i]).join(', '),
            outcome: v === 'tie' ? 'Tie — imposter escaped' : 'Imposter escaped',
          });
        } else if (!s.opts.steal) {
          // Caught with steal disabled: the crew wins outright, +1 each.
          s.players.forEach((_, i) => {
            if (!g.imposters.includes(i)) scores[i] += 1;
          });
          history.push({
            n: g.round,
            word: g.word,
            imposter: g.imposters.map((i) => s.players[i]).join(', '),
            outcome: 'Crew won',
          });
        }
        setState({
          route: 'result',
          game: {
            ...g,
            outcome,
            caught: caught ? (v as number) : null,
            scores,
            history: resolveNow ? history : g.history,
          },
          running: false,
        });
      },
      afterResult: () => {
        const s = getState();
        const g = s.game;
        if (g && g.outcome === 'caught' && s.opts.steal)
          setState({ route: 'guess', guessPick: null, guessResult: null });
        else getState().advance();
      },
      submitGuess: () => {
        const s = getState();
        const g = s.game!;
        if (!s.guessPick) return;
        const correct = s.guessPick === g.word;
        const scores = g.scores.slice();
        if (correct) scores[g.caught!] += 3;
        else
          s.players.forEach((_, i) => {
            if (!g.imposters.includes(i)) scores[i] += 1;
          });
        const history = g.history.concat([
          {
            n: g.round,
            word: g.word,
            imposter: g.imposters.map((i) => s.players[i]).join(', '),
            outcome: correct ? 'Caught but stole the win' : 'Crew won',
          },
        ]);
        setState({
          guessResult: correct ? 'correct' : 'wrong',
          game: { ...g, scores, history },
        });
      },
      afterGuess: () => getState().advance(),
      // After every round the player lands on the round-over scoreboard and
      // chooses whether to play another round or end the game.
      advance: () => setState({ route: 'scoreboard' }),
      endGame: () => setState({ route: 'summary' }),

      // ----- packs library / editor
      togglePackEnabled: (id) =>
        setState((s) => {
          const on = !s.disabled.includes(id);
          return {
            disabled: on ? s.disabled.concat(id) : s.disabled.filter((x) => x !== id),
            selected: on ? s.selected.filter((x) => x !== id) : s.selected,
          };
        }),
      peekPack: (id) => setState((s) => ({ peek: s.peek === id ? null : id })),
      editPack: (p) =>
        setState({
          route: 'packEdit',
          draft: { id: p.id, name: p.name, words: p.words.slice() },
        }),
      deletePack: (id) =>
        setState((s) => ({
          custom: s.custom.filter((x) => x.id !== id),
          selected: s.selected.filter((x) => x !== id),
        })),
      newPack: () =>
        setState({
          route: 'packEdit',
          draft: { id: null, name: '', words: [] },
          pasteText: '',
          draftWord: '',
        }),
      setDraftName: (v) =>
        setState((s) => ({ draft: s.draft ? { ...s.draft, name: v } : s.draft })),
      setDraftWord: (v) => setState({ draftWord: v }),
      addDraftWord: () => {
        const s = getState();
        if (s.draftWord.trim() && s.draft)
          setState({
            draft: { ...s.draft, words: s.draft.words.concat(s.draftWord.trim()) },
            draftWord: '',
          });
      },
      removeDraftWord: (i) =>
        setState((s) => ({
          draft: s.draft
            ? { ...s.draft, words: s.draft.words.filter((_, j) => j !== i) }
            : s.draft,
        })),
      setPaste: (v) => setState({ pasteText: v }),
      importPaste: () => {
        const s = getState();
        const ws = s.pasteText
          .split(/[\n,]/)
          .map((x) => x.trim())
          .filter(Boolean);
        if (ws.length && s.draft)
          setState({
            draft: { ...s.draft, words: s.draft.words.concat(ws) },
            pasteText: '',
          });
      },
      saveDraft: () => {
        const s = getState();
        const d = s.draft;
        if (!d || !d.name.trim() || d.words.length < 6) return;
        const id = d.id || 'c' + Date.now();
        const pack: Pack = {
          id,
          emoji: '⭐',
          name: d.name.trim(),
          words: d.words,
          custom: true,
        };
        setState({
          custom: d.id ? s.custom.map((p) => (p.id === id ? pack : p)) : s.custom.concat(pack),
          draft: null,
          route: 'packs',
          pasteText: '',
          draftWord: '',
        });
      },

      // ----- settings
      resetAll: () => {
        const s = getState();
        if (!s.confirmReset) {
          setState({ confirmReset: true });
          return;
        }
        setState({
          players: ['Ali', 'Sara', 'Bilal'],
          custom: [],
          disabled: [],
          selected: ['dramas'],
          opts: { ...DEFAULT_OPTS },
          game: null,
          confirmReset: false,
          route: 'home',
        });
      },

      share: () => {
        const u = 'Imposter PK — desi imposter party game. Aa jao!';
        try {
          if (navigator.share) navigator.share({ text: u });
          else window.open('https://wa.me/?text=' + encodeURIComponent(u), '_blank');
        } catch {
          /* noop */
        }
      },
    }),
    {
      name: 'imposter-pk-v1',
      storage: createJSONStorage(() => localStorage),
      // Deep-merge opts so newly added options (e.g. `steal`) always fall back
      // to their defaults for users with an older persisted shape.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<State>;
        return {
          ...current,
          ...p,
          opts: { ...current.opts, ...(p.opts ?? {}) },
          game: null, // never rehydrate mid-game — there is no resume feature
        };
      },
      // Persist the roster (so last-played names come back), categories, and
      // options. The in-progress `game` is intentionally NOT persisted — there
      // is no resume feature.
      partialize: (s) => ({
        players: s.players,
        custom: s.custom,
        disabled: s.disabled,
        selected: s.selected,
        opts: s.opts,
      }),
    },
  ),
);

// ----- pure round construction (mirrors the prototype's buildRound)
function buildRound(s: State): Game {
  const packs = DEFAULT_PACKS.concat(s.custom).filter((p) => s.selected.includes(p.id));
  const pack = packs[Math.floor(Math.random() * packs.length)];
  const words = pack.words.slice();
  const wi = Math.floor(Math.random() * words.length);
  const word = words[wi];
  const decoy = words[(wi + 1 + Math.floor(Math.random() * (words.length - 1))) % words.length];
  const idxs = s.players.map((_, i) => i).sort(() => Math.random() - 0.5);
  const nImp = Math.min(s.opts.imposters, Math.max(1, s.players.length - 2));
  const imposters = idxs.slice(0, nImp);
  const prev = s.game;
  return {
    round: prev ? prev.round + 1 : 1,
    scores: prev ? prev.scores : s.players.map(() => 0),
    history: prev ? prev.history : [],
    packId: pack.id,
    packName: pack.name,
    word,
    decoy,
    imposters,
    revealIdx: 0,
    clueIdx: 0,
    phase: 'reveal',
    outcome: null,
    caught: null,
  };
}

export function fmt(t: number): string {
  const m = Math.floor(t / 60);
  const s = t % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}
