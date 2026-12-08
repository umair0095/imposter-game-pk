import { useStore } from '../store';
import { Toggle } from '../components/Toggle';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

const CARD: React.CSSProperties = {
  borderRadius: 20,
  padding: 16,
  background: 'rgba(255,255,255,.1)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
};

function pill(active: boolean): React.CSSProperties {
  return {
    padding: '8px 14px',
    borderRadius: 999,
    fontWeight: 800,
    fontSize: 13,
    cursor: 'pointer',
    background: active ? '#ffd166' : 'rgba(255,255,255,.12)',
    color: active ? '#2b0d3a' : '#fff',
  };
}

export function Options() {
  const opts = useStore((s) => s.opts);
  const players = useStore((s) => s.players);
  const selected = useStore((s) => s.selected);
  const setOpt = useStore((s) => s.setOpt);
  const startRound = useStore((s) => s.startRound);

  const maxImp = Math.max(1, Math.min(3, players.length - 2));
  const startBlocked =
    players.length < 3 || !selected.length || opts.imposters >= players.length - 1;
  const startError =
    players.length < 3
      ? 'Need 3+ players.'
      : !selected.length
        ? 'Select at least one pack.'
        : `Too many imposters for ${players.length} players — clamped to ${maxImp}.`;
  const startEnabled = players.length >= 3 && selected.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="setupPacks" />
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', color: '#ffd166' }}>
        STEP 3 OF 3
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Game options</div>

      {/* Imposters */}
      <div style={CARD}>
        <div style={{ fontWeight: 800 }}>Imposters</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[1, 2, 3]
            .filter((n) => n <= maxImp)
            .map((n) => {
              const active = opts.imposters === n;
              return (
                <div
                  key={n}
                  onClick={() => setOpt('imposters', n)}
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    cursor: 'pointer',
                    background: active ? '#00e0d0' : 'rgba(255,255,255,.12)',
                    color: active ? '#0d2b2a' : '#fff',
                  }}
                >
                  {n}
                </div>
              );
            })}
        </div>
        <div style={{ fontSize: 12, opacity: 0.7 }}>
          Capped at {maxImp} for {players.length} players.
        </div>
      </div>

      {/* Toggles + timer values */}
      <div style={{ ...CARD, gap: 12 }}>
        <ToggleRow
          title="Decoy word"
          sub='Imposter gets a similar word instead of "IMPOSTER"'
          on={opts.decoy}
          onClick={() => setOpt('decoy', !opts.decoy)}
        />
        <ToggleRow
          title="Category hint"
          sub="Imposter sees the pack name"
          on={opts.hint}
          onClick={() => setOpt('hint', !opts.hint)}
        />
        <ToggleRow
          title="Clue timer"
          sub={`${opts.clueSecs}s per player`}
          on={opts.clueTimer}
          onClick={() => setOpt('clueTimer', !opts.clueTimer)}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          {[20, 30, 45].map((n) => (
            <div key={n} onClick={() => setOpt('clueSecs', n)} style={pill(opts.clueSecs === n)}>
              {n}s
            </div>
          ))}
        </div>
        <ToggleRow
          title="Discussion timer"
          sub={`${opts.discussSecs}s of debate`}
          on={opts.discussTimer}
          onClick={() => setOpt('discussTimer', !opts.discussTimer)}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          {[60, 90, 120, 180].map((n) => (
            <div
              key={n}
              onClick={() => setOpt('discussSecs', n)}
              style={pill(opts.discussSecs === n)}
            >
              {n / 60}m
            </div>
          ))}
        </div>
      </div>

      {/* Steal attempt */}
      <div style={CARD}>
        <ToggleRow
          title="Steal attempt"
          sub="A caught imposter gets one guess at the word to steal the win"
          on={opts.steal}
          onClick={() => setOpt('steal', !opts.steal)}
        />
        <div style={{ fontSize: 12, opacity: 0.7 }}>
          Crew win: +1 each. Imposter win: +2. {opts.steal ? 'Steal: +3.' : 'Steal off.'}
        </div>
      </div>

      {startBlocked && (
        <div
          style={{
            borderRadius: 16,
            padding: '12px 14px',
            background: 'rgba(255,46,147,.2)',
            border: '2px solid #ff2e93',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {startError}
        </div>
      )}

      <div
        onClick={startRound}
        style={{
          borderRadius: 999,
          padding: 18,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 22,
          fontWeight: 700,
          cursor: 'pointer',
          background: startEnabled ? '#ff2e93' : 'rgba(255,255,255,.12)',
          color: startEnabled ? '#fff' : 'rgba(255,255,255,.4)',
          boxShadow: '0 8px 0 rgba(0,0,0,.25)',
        }}
      >
        Start Round
      </div>
    </div>
  );
}

function ToggleRow({
  title,
  sub,
  on,
  onClick,
}: {
  title: string;
  sub: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
      <div>
        <div style={{ fontWeight: 800 }}>{title}</div>
        <div style={{ fontSize: 12, opacity: 0.7 }}>{sub}</div>
      </div>
      <Toggle on={on} onClick={onClick} />
    </div>
  );
}
