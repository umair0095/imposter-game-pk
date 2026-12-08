import { useStore } from '../store';
import { Toggle } from '../components/Toggle';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

export function PackLibrary() {
  const allPacks = useStore((s) => s.allPacks());
  const disabled = useStore((s) => s.disabled);
  const peek = useStore((s) => s.peek);
  const newPack = useStore((s) => s.newPack);
  const togglePackEnabled = useStore((s) => s.togglePackEnabled);
  const peekPack = useStore((s) => s.peekPack);
  const editPack = useStore((s) => s.editPack);
  const deletePack = useStore((s) => s.deletePack);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="home" />
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Categories</div>

      <div
        onClick={newPack}
        style={{
          borderRadius: 20,
          padding: 16,
          background: 'rgba(0,224,208,.18)',
          border: '2px dashed #00e0d0',
          fontWeight: 800,
          cursor: 'pointer',
          textAlign: 'center',
        }}
      >
        + Create custom category
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {allPacks.map((p) => {
          const on = !disabled.includes(p.id);
          const open = peek === p.id;
          return (
            <div
              key={p.id}
              style={{
                borderRadius: 20,
                padding: '14px 16px',
                background: 'rgba(255,255,255,.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 22 }}>{p.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>{p.name}</div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>
                    {p.words.length} words · {p.custom ? 'custom' : 'built-in'}
                  </div>
                </div>
                <Toggle on={on} onClick={() => togglePackEnabled(p.id)} size="sm" />
              </div>
              <div
                onClick={() => peekPack(p.id)}
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  opacity: 0.85,
                }}
              >
                {open ? 'Hide words' : 'View words'}
              </div>
              {open && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.words.map((w) => (
                    <div
                      key={w}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 999,
                        background: 'rgba(0,0,0,.28)',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {w}
                    </div>
                  ))}
                </div>
              )}
              {p.custom && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <div
                    onClick={() => editPack(p)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      background: 'rgba(255,209,102,.25)',
                      fontWeight: 800,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Edit
                  </div>
                  <div
                    onClick={() => deletePack(p.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      background: 'rgba(255,46,147,.3)',
                      fontWeight: 800,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
