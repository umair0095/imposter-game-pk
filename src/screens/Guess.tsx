import { useMemo } from 'react';
import { useStore } from '../store';
import { FREDOKA } from '../theme';

export function Guess() {
  const game = useStore((s) => s.game);
  const players = useStore((s) => s.players);
  const allPacks = useStore((s) => s.allPacks());
  const guessPick = useStore((s) => s.guessPick);
  const guessResult = useStore((s) => s.guessResult);
  const setGuessPick = useStore((s) => s.set);
  const submitGuess = useStore((s) => s.submitGuess);
  const afterGuess = useStore((s) => s.afterGuess);

  // Options are fixed once per round so taps don't reshuffle them.
  const options = useMemo(() => {
    if (!game) return [];
    const pack = allPacks.find((p) => p.id === game.packId) || { words: [] as string[] };
    const others = pack.words
      .filter((w) => w !== game.word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return others.concat([game.word]).sort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game?.word, game?.packId, game?.round]);

  if (!game) return null;

  const caughtName =
    game.caught !== null && game.caught !== undefined ? players[game.caught] : '';
  const afterLabel = 'Continue →';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', color: '#ffd166' }}>
        STEAL ATTEMPT
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>
        {caughtName}, guess the word
      </div>
      <div style={{ fontSize: 14, opacity: 0.8 }}>
        Sahi guess = imposter jeet jaayega. Ek hi mauka.
      </div>

      {!guessResult ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {options.map((w) => {
            const on = guessPick === w;
            return (
              <div
                key={w}
                onClick={() => setGuessPick({ guessPick: w })}
                style={{
                  padding: '14px 16px',
                  borderRadius: 18,
                  cursor: 'pointer',
                  background: on ? '#ffd166' : 'rgba(255,255,255,.1)',
                  color: on ? '#2b0d3a' : '#fff',
                  border: `2px solid ${on ? '#fff' : 'transparent'}`,
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {w}
              </div>
            );
          })}
          <div
            onClick={submitGuess}
            style={{
              borderRadius: 999,
              padding: 16,
              textAlign: 'center',
              fontFamily: FREDOKA,
              fontSize: 20,
              fontWeight: 700,
              cursor: 'pointer',
              background: guessPick ? '#ff2e93' : 'rgba(255,255,255,.12)',
              color: guessPick ? '#fff' : 'rgba(255,255,255,.4)',
            }}
          >
            Lock it in
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              borderRadius: 28,
              padding: '30px 22px',
              background:
                guessResult === 'correct'
                  ? 'linear-gradient(150deg,#ff2e93,#6a2ce0)'
                  : 'linear-gradient(150deg,#7cf03d,#00c2b8)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              alignItems: 'center',
              animation: 'pop .25s ease',
            }}
          >
            <div style={{ fontSize: 44 }}>{guessResult === 'correct' ? '😈' : '🎉'}</div>
            <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>
              {guessResult === 'correct' ? 'Steal! Imposter jeet gaya' : 'Galat! Crew jeet gaye'}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, opacity: 0.9 }}>
              The word was {game.word}.
            </div>
          </div>
          <div
            onClick={afterGuess}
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
      )}
    </div>
  );
}
