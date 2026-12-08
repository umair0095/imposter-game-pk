import { useStore, fmt } from '../store';
import { FREDOKA } from '../theme';

export function Clues() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const opts = useStore((s) => s.opts);
  const timeLeft = useStore((s) => s.timeLeft);
  const nextClue = useStore((s) => s.nextClue);
  const toDiscuss = useStore((s) => s.toDiscuss);

  if (!game) return null;

  const cluePlayer = players[game.clueIdx];
  const progress = `${game.clueIdx + 1} / ${players.length}`;
  const onLast = game.clueIdx >= players.length - 1;
  const voteBtnLabel = opts.discussTimer ? 'Start discussion' : 'Start voting';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 800,
          opacity: 0.75,
        }}
      >
        <div>ROUND {game.round} · CLUES</div>
        <div>{progress}</div>
      </div>

      <div
        style={{
          borderRadius: 28,
          padding: '30px 22px',
          background: 'linear-gradient(150deg,#ffd166,#ff7b00)',
          color: '#2b0d3a',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px' }}>CLUE TURN</div>
        <div style={{ fontFamily: FREDOKA, fontSize: 36, fontWeight: 700 }}>{cluePlayer}</div>
        <div style={{ fontSize: 14, fontWeight: 700, opacity: 0.8 }}>
          Ek word ka clue do — sirf ek.
        </div>
        {opts.clueTimer && (
          <div style={{ fontFamily: FREDOKA, fontSize: 44, fontWeight: 700 }}>{fmt(timeLeft)}</div>
        )}
        <div
          onClick={nextClue}
          style={{
            marginTop: 6,
            padding: '14px 26px',
            borderRadius: 999,
            background: '#2b0d3a',
            color: '#fff',
            fontFamily: FREDOKA,
            fontSize: 19,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Next player →
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {players.map((n, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 14px',
              borderRadius: 16,
              background: i === game.clueIdx ? 'rgba(255,209,102,.25)' : 'rgba(255,255,255,.08)',
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            <div style={{ opacity: 0.6 }}>{i + 1}</div>
            <div style={{ flex: 1 }}>{n}</div>
            <div>{i < game.clueIdx ? '✓' : i === game.clueIdx ? '● now' : '—'}</div>
          </div>
        ))}
      </div>

      <div
        onClick={toDiscuss}
        style={{
          borderRadius: 999,
          padding: 16,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 20,
          fontWeight: 700,
          cursor: 'pointer',
          background: onLast ? '#00e0d0' : 'rgba(255,255,255,.12)',
          color: onLast ? '#0d2b2a' : 'rgba(255,255,255,.4)',
        }}
      >
        {voteBtnLabel}
      </div>
    </div>
  );
}
