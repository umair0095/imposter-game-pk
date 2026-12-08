import { useStore } from '../store';
import { FREDOKA } from '../theme';

export function Result() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const steal = useStore((s) => s.opts.steal);
  const vote = useStore((s) => s.vote);
  const afterResult = useStore((s) => s.afterResult);

  if (!game) return null;

  const caught = game.outcome === 'caught';
  const resultBg = caught
    ? 'linear-gradient(150deg,#7cf03d,#00c2b8)'
    : 'linear-gradient(150deg,#ff2e93,#6a2ce0)';
  const resultEmoji = caught ? '🎯' : '🕵️';
  const resultTitle = caught
    ? 'Pakra gaya!'
    : vote === 'tie'
      ? 'Vote tie — imposter bach gaya'
      : 'Ghalat banda!';
  const resultBody = caught
    ? steal
      ? `${players[game.caught!]} was an imposter. Now they get one steal attempt.`
      : `${players[game.caught!]} was an imposter. Crew ne pakad liya — +1 each.`
    : 'The imposter walks free and takes the round (+2).';
  const imposterNames = game.imposters.map((i) => players[i]).join(', ');
  const afterLabel = 'Continue →';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          borderRadius: 28,
          padding: '30px 22px',
          background: resultBg,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          alignItems: 'center',
          animation: 'pop .25s ease',
        }}
      >
        <div style={{ fontSize: 46 }}>{resultEmoji}</div>
        <div style={{ fontFamily: FREDOKA, fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
          {resultTitle}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, opacity: 0.9, maxWidth: 300, textWrap: 'pretty' }}>
          {resultBody}
        </div>
      </div>

      <div
        style={{
          borderRadius: 22,
          padding: 18,
          background: 'rgba(255,255,255,.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.7 }}>
          SECRET WORD
        </div>
        <div style={{ fontFamily: FREDOKA, fontSize: 26, fontWeight: 700, color: '#ffd166' }}>
          {game.word}
        </div>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.7, marginTop: 8 }}>
          IMPOSTER(S)
        </div>
        <div style={{ fontWeight: 800, fontSize: 18 }}>{imposterNames}</div>
        <div style={{ fontSize: 13, opacity: 0.75 }}>Category: {game.packName}</div>
      </div>

      <div
        onClick={afterResult}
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
        {afterLabel}
      </div>
    </div>
  );
}
