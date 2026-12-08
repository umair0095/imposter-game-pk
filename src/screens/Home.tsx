import { useStore } from '../store';
import { FREDOKA } from '../theme';
import type { Route } from '../types';

const TILES: [string, string, Route][] = [
  ['📖', 'How to Play', 'how'],
  ['🎴', 'Categories', 'packs'],
  ['⚙️', 'Settings', 'settings'],
  ['ℹ️', 'About', 'about'],
];

export function Home() {
  const go = useStore((s) => s.go);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, animation: 'pop .25s ease' }}>
      <div
        style={{
          borderRadius: 28,
          padding: '26px 22px',
          background: 'linear-gradient(150deg,#ff2e93,#6a2ce0 70%)',
          boxShadow: '0 14px 0 rgba(0,0,0,.22)',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', color: '#ffd166' }}>
          PASS &amp; PLAY · 3–15 DOST
        </div>
        <div style={{ fontFamily: FREDOKA, fontSize: 38, lineHeight: 1.05, fontWeight: 700, marginTop: 8 }}>
          Kaun hai
          <br />
          imposter?
        </div>
        <div style={{ fontSize: 15, opacity: 0.9, marginTop: 10, maxWidth: 300, textWrap: 'pretty' }}>
          Ek phone, ek secret word, aur ek jhoota. Clues do, shak karo, vote karo.
        </div>
      </div>

      <div
        onClick={() => go('players')}
        style={{
          borderRadius: 24,
          padding: 20,
          background: '#00e0d0',
          color: '#0d2b2a',
          fontFamily: FREDOKA,
          fontSize: 26,
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: '0 10px 0 #009e93',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        Start Game <span>→</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {TILES.map(([emoji, label, route]) => (
          <div
            key={route}
            onClick={() => go(route)}
            style={{
              borderRadius: 20,
              padding: 16,
              background: 'rgba(255,255,255,.12)',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            {emoji}
            <div style={{ marginTop: 8 }}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, opacity: 0.65, textAlign: 'center' }}>
        No login. Works offline. Free forever.
      </div>
    </div>
  );
}
