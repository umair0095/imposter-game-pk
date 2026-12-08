import { useStore } from '../store';
import { Toggle } from '../components/Toggle';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

export function Settings() {
  const opts = useStore((s) => s.opts);
  const players = useStore((s) => s.players);
  const confirmReset = useStore((s) => s.confirmReset);
  const setOpt = useStore((s) => s.setOpt);
  const resetAll = useStore((s) => s.resetAll);

  const maxImp = Math.max(1, Math.min(3, players.length - 2));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="home" />
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Settings</div>

      <div
        style={{
          borderRadius: 20,
          padding: 16,
          background: 'rgba(255,255,255,.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', opacity: 0.7 }}>
          DEFAULTS
        </div>
        <Row label="Decoy word">
          <Toggle on={opts.decoy} onClick={() => setOpt('decoy', !opts.decoy)} />
        </Row>
        <Row label="Category hint">
          <Toggle on={opts.hint} onClick={() => setOpt('hint', !opts.hint)} />
        </Row>
        <Row label="Steal attempt">
          <Toggle on={opts.steal} onClick={() => setOpt('steal', !opts.steal)} />
        </Row>
        <Row label="Sound">
          <Toggle on={opts.sound} onClick={() => setOpt('sound', !opts.sound)} />
        </Row>
        <Row label="Vibration">
          <Toggle on={opts.vibe} onClick={() => setOpt('vibe', !opts.vibe)} />
        </Row>
        <Row label="Default imposters">
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3]
              .filter((n) => n <= maxImp)
              .map((n) => {
                const active = opts.imposters === n;
                return (
                  <div
                    key={n}
                    onClick={() => setOpt('imposters', n)}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 14,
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
        </Row>
      </div>

      <div
        onClick={resetAll}
        style={{
          borderRadius: 999,
          padding: 16,
          textAlign: 'center',
          fontWeight: 800,
          cursor: 'pointer',
          background: 'rgba(255,46,147,.3)',
          border: '2px solid #ff2e93',
        }}
      >
        {confirmReset ? 'Tap again to erase everything' : 'Reset app data'}
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ fontWeight: 800 }}>{label}</div>
      {children}
    </div>
  );
}
