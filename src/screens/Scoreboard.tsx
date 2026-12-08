import { useStore } from '../store';
import { FREDOKA } from '../theme';
import { scoreRows } from './scoreRows';

export function Scoreboard() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const nextRound = useStore((s) => s.nextRound);
  const endGame = useStore((s) => s.endGame);

  const rows = scoreRows(players, game);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.75 }}>
        AFTER ROUND {game ? game.round : 1}
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Scoreboard</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map((s) => (
          <div
            key={s.name + s.rank}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 16px',
              borderRadius: 18,
              background: s.leader ? 'rgba(255,209,102,.22)' : 'rgba(255,255,255,.08)',
              fontWeight: 800,
            }}
          >
            <div style={{ width: 28, fontFamily: FREDOKA, fontSize: 18 }}>{s.rank}</div>
            <div style={{ flex: 1, fontSize: 17 }}>{s.name}</div>
            <div style={{ fontFamily: FREDOKA, fontSize: 22, color: '#ffd166' }}>{s.score}</div>
          </div>
        ))}
      </div>

      <div
        onClick={nextRound}
        style={{
          borderRadius: 999,
          padding: 18,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 21,
          fontWeight: 700,
          cursor: 'pointer',
          background: '#ff2e93',
          boxShadow: '0 8px 0 #b3005f',
        }}
      >
        Play another round →
      </div>
      <div
        onClick={endGame}
        style={{
          borderRadius: 999,
          padding: 14,
          textAlign: 'center',
          fontWeight: 800,
          cursor: 'pointer',
          background: 'rgba(255,255,255,.14)',
        }}
      >
        End game
      </div>
    </div>
  );
}
