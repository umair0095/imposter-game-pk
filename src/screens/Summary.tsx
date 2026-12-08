import { useStore } from '../store';
import { FREDOKA } from '../theme';
import { scoreRows } from './scoreRows';

export function Summary() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const playAgain = useStore((s) => s.startRound);
  const go = useStore((s) => s.go);

  const rows = scoreRows(players, game);

  const winnerLine = (() => {
    if (!game) return '';
    const max = Math.max(...game.scores);
    const win = players.filter((_, i) => game.scores[i] === max);
    return win.join(' & ') + ' jeet gaye!';
  })();
  const recap = game ? game.history.slice().reverse() : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          borderRadius: 28,
          padding: '30px 22px',
          background: 'linear-gradient(150deg,#ffd166,#ff2e93)',
          color: '#2b0d3a',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: 46 }}>🏆</div>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px' }}>GAME OVER</div>
        <div style={{ fontFamily: FREDOKA, fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
          {winnerLine}
        </div>
        <div style={{ fontWeight: 700 }}>{game ? game.round : 0} rounds played</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map((s) => (
          <div
            key={s.name + s.rank}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              borderRadius: 18,
              background: s.leader ? 'rgba(255,209,102,.22)' : 'rgba(255,255,255,.08)',
              fontWeight: 800,
            }}
          >
            <div style={{ width: 28, fontFamily: FREDOKA, fontSize: 18 }}>{s.rank}</div>
            <div style={{ flex: 1, fontSize: 16 }}>{s.name}</div>
            <div style={{ fontFamily: FREDOKA, fontSize: 20, color: '#ffd166' }}>{s.score}</div>
          </div>
        ))}
      </div>

      <div style={{ borderRadius: 20, padding: 16, background: 'rgba(255,255,255,.1)' }}>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.7, marginBottom: 8 }}>
          RECAP
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {recap.map((r, i) => (
            <div key={i} style={{ fontSize: 13, fontWeight: 700, opacity: 0.9 }}>
              R{r.n} · {r.word} — imposter {r.imposter} · {r.outcome}
            </div>
          ))}
        </div>
      </div>

      <div
        onClick={playAgain}
        style={{
          borderRadius: 999,
          padding: 18,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 21,
          fontWeight: 700,
          cursor: 'pointer',
          background: '#00e0d0',
          color: '#0d2b2a',
          boxShadow: '0 8px 0 #009e93',
        }}
      >
        Play again (same setup)
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <div
          onClick={() => go('players')}
          style={{
            flex: 1,
            borderRadius: 999,
            padding: 14,
            textAlign: 'center',
            fontWeight: 800,
            cursor: 'pointer',
            background: 'rgba(255,255,255,.14)',
          }}
        >
          New game
        </div>
        <div
          onClick={() => go('home')}
          style={{
            flex: 1,
            borderRadius: 999,
            padding: 14,
            textAlign: 'center',
            fontWeight: 800,
            cursor: 'pointer',
            background: 'rgba(255,255,255,.14)',
          }}
        >
          Home
        </div>
      </div>
    </div>
  );
}
