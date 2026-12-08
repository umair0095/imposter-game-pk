import { useStore } from '../store';
import { FREDOKA } from '../theme';

export function Header() {
  const go = useStore((s) => s.go);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div
        onClick={() => go('home')}
        style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 14,
            background: 'linear-gradient(135deg,#ffd166,#ff2e93)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FREDOKA,
            fontSize: 20,
            fontWeight: 700,
            color: '#2b0d3a',
            boxShadow: '0 6px 0 rgba(0,0,0,.25)',
          }}
        >
          ?
        </div>
        <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 19, letterSpacing: '.4px' }}>
          Imposter <span style={{ color: '#ffd166' }}>PK</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <div
          onClick={() => go('packs')}
          style={{
            padding: '8px 12px',
            borderRadius: 999,
            background: 'rgba(255,255,255,.14)',
            fontSize: 12,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Categories
        </div>
        <div
          onClick={() => go('settings')}
          style={{
            padding: '8px 12px',
            borderRadius: 999,
            background: 'rgba(255,255,255,.14)',
            fontSize: 12,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          ⚙
        </div>
      </div>
    </div>
  );
}
