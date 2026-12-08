import { useStore } from '../store';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

export function About() {
  const share = useStore((s) => s.share);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="home" />
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>About</div>
      <div
        style={{
          borderRadius: 20,
          padding: 18,
          background: 'rgba(255,255,255,.1)',
          fontSize: 14,
          lineHeight: 1.6,
          fontWeight: 600,
        }}
      >
        Imposter PK v1.0 — a pass-and-play party game with desi word packs. No account, no ads, no
        internet needed after the first load. Add it to your home screen and it works on a plane, in
        a load-shedding blackout, on a rooftop in Lahore.
      </div>
      <div
        style={{
          borderRadius: 20,
          padding: 18,
          background: 'rgba(0,224,208,.16)',
          fontSize: 14,
          fontWeight: 800,
        }}
      >
        📶 Offline-ready · installable · all data stays on your device
      </div>
      <div
        onClick={share}
        style={{
          borderRadius: 999,
          padding: 16,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 20,
          fontWeight: 700,
          cursor: 'pointer',
          background: '#25D366',
          color: '#07321a',
        }}
      >
        Share on WhatsApp
      </div>
    </div>
  );
}
