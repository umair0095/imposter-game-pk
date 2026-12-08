import { useStore, fmt } from '../store';
import { FREDOKA } from '../theme';

export function Discuss() {
  const game = useStore((s) => s.game);
  const timeLeft = useStore((s) => s.timeLeft);
  const running = useStore((s) => s.running);
  const toggleTimer = useStore((s) => s.toggleTimer);
  const addTime = useStore((s) => s.addTime);
  const toVote = useStore((s) => s.toVote);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.75 }}>
        ROUND {game ? game.round : 1} · DEBATE
      </div>
      <div
        style={{
          borderRadius: 28,
          padding: '34px 22px',
          background: 'linear-gradient(150deg,#00c2b8,#6a2ce0)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          alignItems: 'center',
        }}
      >
        <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Bahas shuru!</div>
        <div style={{ fontFamily: FREDOKA, fontSize: 64, fontWeight: 700, lineHeight: 1 }}>
          {fmt(timeLeft)}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div
            onClick={toggleTimer}
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              background: '#ffd166',
              color: '#2b0d3a',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {running ? 'Pause' : 'Resume'}
          </div>
          <div
            onClick={addTime}
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              background: 'rgba(0,0,0,.3)',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            +30s
          </div>
        </div>
        <div style={{ fontSize: 13, opacity: 0.85, maxWidth: 280, textWrap: 'pretty' }}>
          Sawaal poocho, clues compare karo, phir vote.
        </div>
      </div>
      <div
        onClick={toVote}
        style={{
          borderRadius: 999,
          padding: 18,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 22,
          fontWeight: 700,
          cursor: 'pointer',
          background: '#ff2e93',
          color: '#fff',
          boxShadow: '0 8px 0 #b3005f',
        }}
      >
        Go to voting
      </div>
    </div>
  );
}
