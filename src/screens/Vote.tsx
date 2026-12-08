import { useStore } from '../store';
import { COLORS } from '../data/packs';
import { FREDOKA } from '../theme';

export function Vote() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const vote = useStore((s) => s.vote);
  const pickVote = useStore((s) => s.pickVote);
  const confirmVote = useStore((s) => s.confirmVote);

  const canConfirm = vote !== null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.75 }}>
        ROUND {game ? game.round : 1} · VOTE
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Kaun hai imposter?</div>
      <div style={{ fontSize: 14, opacity: 0.8 }}>Group decide kare, phir host tap kare.</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {players.map((n, i) => {
          const on = vote === i;
          return (
            <div
              key={i}
              onClick={() => pickVote(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 16px',
                borderRadius: 18,
                cursor: 'pointer',
                background: on ? '#ff2e93' : 'rgba(255,255,255,.1)',
                color: '#fff',
                border: `2px solid ${on ? '#ffd166' : 'transparent'}`,
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  background: COLORS[i % COLORS.length],
                  color: '#2b0d3a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                }}
              >
                {i + 1}
              </div>
              {n}
            </div>
          );
        })}
        <div
          onClick={() => pickVote('tie')}
          style={{
            padding: '14px 16px',
            borderRadius: 18,
            cursor: 'pointer',
            background: vote === 'tie' ? '#ff2e93' : 'rgba(255,255,255,.06)',
            color: '#fff',
            border: '2px dashed rgba(255,255,255,.4)',
            fontWeight: 800,
            fontSize: 15,
          }}
        >
          🤝 Tie / no majority
        </div>
      </div>

      <div
        onClick={confirmVote}
        style={{
          borderRadius: 999,
          padding: 18,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 22,
          fontWeight: 700,
          cursor: 'pointer',
          background: canConfirm ? '#ffd166' : 'rgba(255,255,255,.12)',
          color: canConfirm ? '#2b0d3a' : 'rgba(255,255,255,.4)',
        }}
      >
        Confirm vote
      </div>
    </div>
  );
}
