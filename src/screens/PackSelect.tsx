import { useStore } from '../store';
import { FREDOKA } from '../theme';
import { Back } from '../components/Back';

export function PackSelect() {
  const enabledPacks = useStore((s) => s.enabledPacks());
  const selected = useStore((s) => s.selected);
  const allPacks = useStore((s) => s.allPacks());
  const togglePackSelect = useStore((s) => s.togglePackSelect);
  const go = useStore((s) => s.go);
  const toOptions = useStore((s) => s.toOptions);

  const invalid =
    !selected.length ||
    allPacks.filter((p) => selected.includes(p.id)).some((p) => p.words.length < 6);
  const error = !selected.length
    ? 'Ek category chuno.'
    : 'A selected category has fewer than 6 words.';
  const canContinue = selected.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="players" />
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', color: '#ffd166' }}>
        STEP 2 OF 3
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Pick your categories</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {enabledPacks.map((p) => {
          const on = selected.includes(p.id);
          return (
            <div
              key={p.id}
              onClick={() => togglePackSelect(p.id)}
              style={{
                borderRadius: 20,
                padding: 14,
                cursor: 'pointer',
                background: on ? '#ff2e93' : 'rgba(255,255,255,.1)',
                color: '#fff',
                border: `2px solid ${on ? '#ffd166' : 'transparent'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                minHeight: 104,
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontSize: 22 }}>{p.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>{p.name}</div>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.75 }}>
                {p.words.length} words {on ? '✓' : ''}
              </div>
            </div>
          );
        })}
      </div>

      <div
        onClick={() => go('packs')}
        style={{
          textAlign: 'center',
          fontSize: 13,
          fontWeight: 800,
          textDecoration: 'underline',
          cursor: 'pointer',
          opacity: 0.85,
        }}
      >
        Manage categories
      </div>

      {invalid && (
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
          {error}
        </div>
      )}

      <div
        onClick={toOptions}
        style={{
          borderRadius: 999,
          padding: 16,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 20,
          fontWeight: 700,
          cursor: 'pointer',
          background: canContinue ? '#ffd166' : 'rgba(255,255,255,.12)',
          color: canContinue ? '#2b0d3a' : 'rgba(255,255,255,.4)',
        }}
      >
        Continue →
      </div>
    </div>
  );
}
