import { Link } from 'react-router-dom';
import { BG_FIELD, FREDOKA } from '../theme';
import './landing.css';

const shareWhatsApp = () => {
  const u = 'Imposter PK — desi imposter party game. Aa jao! ' + window.location.origin + '/play';
  try {
    if (navigator.share) navigator.share({ text: u });
    else window.open('https://wa.me/?text=' + encodeURIComponent(u), '_blank');
  } catch {
    /* noop */
  }
};

const HOW = [
  { emoji: '🤫', title: 'Reveal', body: "Pass the phone. Each player peeks at their word — or finds out they're the imposter.", bg: 'linear-gradient(160deg,#6a2ce0,#3a1170)', fg: '#fff' },
  { emoji: '💡', title: 'Clues', body: 'One word each, in order. Too obvious and the imposter learns the word.', bg: 'linear-gradient(160deg,#ff7b00,#c23b00)', fg: '#fff' },
  { emoji: '🗣️', title: 'Debate', body: 'Optional timer. Accuse, defend, betray your cousin.', bg: 'linear-gradient(160deg,#00c2b8,#00706a)', fg: '#fff' },
  { emoji: '🗳️', title: 'Vote', body: 'Tap the suspect. A tie means the imposter walks free.', bg: 'linear-gradient(160deg,#ff2e93,#8b0038)', fg: '#fff' },
  { emoji: '😈', title: 'Steal', body: 'Caught? The imposter gets one guess at the word to steal the win.', bg: 'linear-gradient(160deg,#ffd166,#e08e00)', fg: '#2b0d3a' },
];

const PACKS = [
  ['📺', 'Pakistani Dramas', '12 words'],
  ['🏏', 'Cricketers', '12 words'],
  ['🍛', 'Pakistani Food', '12 words'],
  ['🎶', 'Coke Studio Songs', '12 words'],
  ['🕌', 'Cities & Places', '12 words'],
  ['🗳️', 'Politicians', '10 words'],
  ['🎬', 'Celebrities', '12 words'],
  ['🛍️', 'Brands', '12 words'],
  ['💬', 'Everyday Urdu', '12 words'],
];

const STATS: [string, string, string][] = [
  ['3–15', 'players, one phone', '#ffd166'],
  ['0', 'logins, ads, or data', '#00e0d0'],
  ['~5 min', 'per round', '#ff5ca8'],
  ['100%', 'offline after first load', '#7cf03d'],
];

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: BG_FIELD, overflow: 'hidden' }}>
      {/* Nav */}
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: '22px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 16,
              background: 'linear-gradient(135deg,#ffd166,#ff2e93)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FREDOKA,
              fontSize: 24,
              fontWeight: 700,
              color: '#2b0d3a',
              boxShadow: '0 6px 0 rgba(0,0,0,.28)',
            }}
          >
            ?
          </div>
          <div style={{ fontFamily: FREDOKA, fontSize: 22, fontWeight: 600, letterSpacing: '.4px', color: '#fff' }}>
            Imposter <span style={{ color: '#ffd166' }}>PK</span>
          </div>
        </div>
        <div className="l-nav-links">
          <a href="#how" style={navPill}>How it works</a>
          <a href="#packs" style={navPill}>Categories</a>
          <Link to="/play" style={{ padding: '12px 20px', borderRadius: 999, background: '#00e0d0', color: '#0d2b2a', fontWeight: 900, fontSize: 14, boxShadow: '0 6px 0 #009e93', textDecoration: 'none' }}>
            Play free
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '40px 28px 70px' }}>
        <div className="l-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                gap: 8,
                padding: '9px 16px',
                borderRadius: 999,
                background: 'rgba(255,209,102,.18)',
                border: '2px solid rgba(255,209,102,.5)',
                fontWeight: 900,
                fontSize: 13,
                letterSpacing: '1px',
                color: '#ffd166',
              }}
            >
              🇵🇰 DESI WORD PACKS · 3–15 DOST · ONE PHONE
            </div>
            <div className="l-hero-title" style={{ fontFamily: FREDOKA, fontSize: 74, lineHeight: 0.98, fontWeight: 700, color: '#fff', textWrap: 'balance' }}>
              Kaun hai
              <br />
              <span style={{ color: '#ffd166' }}>imposter?</span>
            </div>
            <div style={{ fontSize: 20, lineHeight: 1.55, fontWeight: 600, color: '#fff', opacity: 0.9, maxWidth: 520, textWrap: 'pretty' }}>
              Everyone gets the same secret word — except one jhoota. Give one-word clues, argue like
              a family WhatsApp group, then vote. Free, no login, works offline.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
              <Link to="/play" style={{ padding: '20px 34px', borderRadius: 999, background: '#ff2e93', color: '#fff', fontFamily: FREDOKA, fontSize: 24, fontWeight: 700, boxShadow: '0 10px 0 #b3005f', textDecoration: 'none' }}>
                Start playing →
              </Link>
              <div onClick={shareWhatsApp} style={{ padding: '18px 26px', borderRadius: 999, background: '#25D366', color: '#07321a', fontFamily: FREDOKA, fontSize: 20, fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 0 #128c3e' }}>
                Share on WhatsApp
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, fontWeight: 800, fontSize: 14, color: '#fff', opacity: 0.85 }}>
              <div>✅ No account</div>
              <div>📶 Works offline</div>
              <div>📲 Add to home screen</div>
              <div>💸 Free forever</div>
            </div>
          </div>

          {/* Phone mockup */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', top: -10, left: -6, width: 120, height: 120, borderRadius: 999, background: 'rgba(0,224,208,.35)', filter: 'blur(2px)', animation: 'drift 7s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', bottom: 20, right: -10, width: 90, height: 90, borderRadius: 999, background: 'rgba(255,209,102,.35)', animation: 'drift 9s ease-in-out infinite' }} />
            <div style={{ position: 'relative', width: 300, borderRadius: 42, border: '8px solid rgba(0,0,0,.45)', background: '#2b0d3a', padding: '26px 20px 30px', boxShadow: '0 24px 0 rgba(0,0,0,.28)', animation: 'floatyRot 6s ease-in-out infinite', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '2px', opacity: 0.6, textAlign: 'center', color: '#fff' }}>SECRET WORD</div>
              <div style={{ borderRadius: 26, padding: '30px 18px', background: 'linear-gradient(150deg,#ffd166,#7cf03d)', color: '#2b0d3a', textAlign: 'center' }}>
                <div style={{ fontFamily: FREDOKA, fontSize: 34, fontWeight: 700, lineHeight: 1.05 }}>Nihari</div>
                <div style={{ fontSize: 13, fontWeight: 800, marginTop: 8, opacity: 0.75 }}>Pack · Pakistani Food</div>
              </div>
              <div style={{ borderRadius: 22, padding: 18, background: 'linear-gradient(150deg,#ff2e93,#8b0038)', textAlign: 'center', color: '#fff' }}>
                <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '2px', opacity: 0.8 }}>SARA SEES</div>
                <div style={{ fontFamily: FREDOKA, fontSize: 26, fontWeight: 700, marginTop: 6 }}>IMPOSTER</div>
              </div>
              <div style={{ borderRadius: 999, padding: 14, background: '#00e0d0', color: '#0d2b2a', fontFamily: FREDOKA, fontSize: 18, fontWeight: 700, textAlign: 'center' }}>Got it — hide</div>
            </div>
          </div>
        </div>
      </div>

      {/* How a round goes */}
      <div id="how" style={{ background: 'rgba(0,0,0,.22)', padding: '70px 28px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 30 }}>
          <div style={{ fontFamily: FREDOKA, fontSize: 46, fontWeight: 700, color: '#fff' }}>How a round goes</div>
          <div className="l-grid5">
            {HOW.map((h) => (
              <div key={h.title} style={{ borderRadius: 26, padding: 22, background: h.bg, color: h.fg, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 30 }}>{h.emoji}</div>
                <div style={{ fontFamily: FREDOKA, fontSize: 20, fontWeight: 600 }}>{h.title}</div>
                <div style={{ fontSize: 14, fontWeight: 600, opacity: 0.9, textWrap: 'pretty' }}>{h.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Word packs */}
      <div id="packs" style={{ padding: '70px 28px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ fontFamily: FREDOKA, fontSize: 46, fontWeight: 700, lineHeight: 1.05, color: '#fff' }}>
              Categories that
              <br />
              actually feel desi
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, color: '#fff', opacity: 0.85, maxWidth: 380, textWrap: 'pretty' }}>
              Ten bundled categories ship with the app. Make your own for your mohalla, office, or family group.
            </div>
          </div>
          <div className="l-grid5">
            {PACKS.map(([emoji, name, count]) => (
              <div key={name} style={{ borderRadius: 22, padding: 18, background: 'rgba(255,255,255,.1)', fontWeight: 800, color: '#fff' }}>
                <div style={{ fontSize: 26 }}>{emoji}</div>
                <div style={{ marginTop: 10 }}>{name}</div>
                <div style={{ fontSize: 12, opacity: 0.65 }}>{count}</div>
              </div>
            ))}
            <div style={{ borderRadius: 22, padding: 18, background: 'rgba(0,224,208,.18)', border: '2px dashed #00e0d0', fontWeight: 800, color: '#fff' }}>
              <div style={{ fontSize: 26 }}>⭐</div>
              <div style={{ marginTop: 10 }}>Your custom category</div>
              <div style={{ fontSize: 12, opacity: 0.75 }}>Paste a list, done</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: '0 28px 70px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div className="l-grid4">
            {STATS.map(([fig, label, color]) => (
              <div key={label} style={{ borderRadius: 24, padding: 24, background: 'rgba(255,255,255,.1)' }}>
                <div style={{ fontFamily: FREDOKA, fontSize: 40, fontWeight: 700, color }}>{fig}</div>
                <div style={{ fontWeight: 800, marginTop: 6, color: '#fff' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Closing banner */}
      <div style={{ padding: '0 28px 80px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', borderRadius: 40, padding: '56px 44px', background: 'linear-gradient(140deg,#ffd166,#ff2e93 55%,#6a2ce0)', color: '#2b0d3a', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 28, boxShadow: '0 18px 0 rgba(0,0,0,.25)' }}>
          <div>
            <div style={{ fontFamily: FREDOKA, fontSize: 52, fontWeight: 700, lineHeight: 1.02, color: '#fff' }}>
              Send the link.
              <br />
              Gather the group.
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 12, color: 'rgba(43,13,58,.85)' }}>
              Opens instantly in any browser. Install it and it never needs internet again.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Link to="/play" style={{ padding: '20px 34px', borderRadius: 999, background: '#2b0d3a', color: '#fff', fontFamily: FREDOKA, fontSize: 24, fontWeight: 700, textAlign: 'center', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textDecoration: 'none' }}>
              Play now — free
            </Link>
            <div onClick={shareWhatsApp} style={{ padding: '16px 28px', borderRadius: 999, background: '#25D366', color: '#07321a', fontFamily: FREDOKA, fontSize: 19, fontWeight: 700, textAlign: 'center', cursor: 'pointer' }}>
              Share on WhatsApp
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '2px solid rgba(255,255,255,.12)', padding: '26px 28px', display: 'flex', justifyContent: 'center', gap: 18, flexWrap: 'wrap', fontWeight: 800, fontSize: 13, color: '#fff', opacity: 0.6 }}>
        <Link to="/play" style={{ color: '#fff', textDecoration: 'none' }}>Play</Link>
        <span>·</span>
        <span>Made for desi party nights</span>
        <span>·</span>
        <span>v1.0</span>
      </div>
    </div>
  );
}

const navPill: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: 999,
  background: 'rgba(255,255,255,.12)',
  fontWeight: 800,
  fontSize: 14,
  color: '#fff',
  textDecoration: 'none',
};
