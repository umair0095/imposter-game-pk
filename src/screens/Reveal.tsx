import { useStore } from '../store';
import { FREDOKA } from '../theme';

export function Reveal() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const opts = useStore((s) => s.opts);
  const gate = useStore((s) => s.gate);
  const revealRole = useStore((s) => s.revealRole);
  const hideRole = useStore((s) => s.hideRole);

  if (!game) return null;

  const isImposter = game.imposters.includes(game.revealIdx);
  const currentPlayer = players[game.revealIdx] || players[0];
  const progress = `${Math.min(game.revealIdx + 1, players.length)} / ${players.length}`;

  const roleWord = isImposter ? (opts.decoy ? game.decoy : 'IMPOSTER') : game.word;
  const roleLabel = isImposter ? 'YOUR ROLE' : 'SECRET WORD';
  const roleFg = isImposter ? '#fff' : '#2b0d3a';
  const roleBg = isImposter
    ? 'linear-gradient(150deg,#ff2e93,#8b0038)'
    : 'linear-gradient(150deg,#ffd166,#7cf03d)';
  const roleHelp = isImposter
    ? opts.decoy
      ? 'This may not be the real word. Bluff carefully.'
      : 'You are the imposter. Bluff. ' + (opts.hint ? 'Category: ' + game.packName : '')
    : "Give a one-word clue when it is your turn. Don't be too obvious.";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: '60vh' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 800,
          opacity: 0.75,
        }}
      >
        <div>ROUND {game.round}</div>
        <div>{progress}</div>
      </div>

      {gate === 'closed' ? (
        <div
          style={{
            borderRadius: 28,
            padding: '34px 22px',
            background: 'linear-gradient(150deg,#6a2ce0,#00c2b8)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 44, animation: 'floaty 2.4s ease-in-out infinite' }}>📱</div>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '2px', opacity: 0.85 }}>
            PASS THE PHONE TO
          </div>
          <div style={{ fontFamily: FREDOKA, fontSize: 36, fontWeight: 700, lineHeight: 1.05 }}>
            {currentPlayer}
          </div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>Baaki sab, screen se nazrein hata lo.</div>
          <div
            onClick={revealRole}
            style={{
              marginTop: 6,
              padding: '16px 28px',
              borderRadius: 999,
              background: '#ffd166',
              color: '#2b0d3a',
              fontFamily: FREDOKA,
              fontSize: 20,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 0 #c79a2c',
            }}
          >
            I'm {currentPlayer} — reveal
          </div>
        </div>
      ) : (
        <div
          style={{
            borderRadius: 28,
            padding: '34px 22px',
            background: roleBg,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            alignItems: 'center',
            animation: 'pop .2s ease',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '2px', opacity: 0.8, color: roleFg }}>
            {roleLabel}
          </div>
          <div style={{ fontFamily: FREDOKA, fontSize: 34, fontWeight: 700, lineHeight: 1.1, color: roleFg }}>
            {roleWord}
          </div>
          <div style={{ fontSize: 13, opacity: 0.85, maxWidth: 280, textWrap: 'pretty', color: roleFg }}>
            {roleHelp}
          </div>
          <div
            onClick={hideRole}
            style={{
              marginTop: 8,
              padding: '16px 28px',
              borderRadius: 999,
              background: '#1b0f2e',
              color: '#fff',
              fontFamily: FREDOKA,
              fontSize: 20,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Got it — hide
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {players.map((n, i) => (
          <div
            key={i}
            style={{
              padding: '7px 12px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 800,
              background: i < game.revealIdx ? 'rgba(124,240,61,.25)' : 'rgba(255,255,255,.1)',
              color: '#fff',
            }}
          >
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}
