import { useStore } from '../store';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

const RULES = [
  {
    n: 1,
    title: 'Sab ko word milta hai',
    body: 'Everyone secretly sees the same secret word — except the imposter(s), who see "IMPOSTER" or a sneaky decoy word.',
  },
  {
    n: 2,
    title: 'Ek clue, apni baari par',
    body: 'In turn order, each player says ONE word as a clue. Too obvious and the imposter learns the word; too vague and you look guilty.',
  },
  { n: 3, title: 'Bahas karo', body: 'Debate freely. Compare clues, accuse, defend.' },
  {
    n: 4,
    title: 'Vote karo',
    body: 'The group votes for one suspect. A tie means the imposter escapes.',
  },
  {
    n: 5,
    title: 'Steal attempt',
    body: 'If the imposter is caught they get ONE guess at the secret word — guess right and they steal the win.',
  },
];

export function HowToPlay() {
  const go = useStore((s) => s.go);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="home" />
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>How to play</div>
      {RULES.map((r) => (
        <div
          key={r.n}
          style={{
            borderRadius: 20,
            padding: 16,
            background: 'rgba(255,255,255,.1)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              minWidth: 34,
              height: 34,
              borderRadius: 12,
              background: '#ffd166',
              color: '#2b0d3a',
              fontFamily: FREDOKA,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {r.n}
          </div>
          <div>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>{r.title}</div>
            <div style={{ fontSize: 14, opacity: 0.85, textWrap: 'pretty' }}>{r.body}</div>
          </div>
        </div>
      ))}
      <div
        onClick={() => go('players')}
        style={{
          borderRadius: 999,
          padding: 16,
          background: '#ff2e93',
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 20,
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: '0 8px 0 #b3005f',
        }}
      >
        Let's play
      </div>
    </div>
  );
}
