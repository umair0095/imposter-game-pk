import { useStore } from '../store';
import { COLORS } from '../data/packs';
import { FREDOKA } from '../theme';
import { Back } from '../components/Back';

export function Players() {
  const players = useStore((s) => s.players);
  const newName = useStore((s) => s.newName);
  const setNewName = useStore((s) => s.setNewName);
  const addPlayerNamed = useStore((s) => s.addPlayerNamed);
  const renamePlayer = useStore((s) => s.renamePlayer);
  const removePlayer = useStore((s) => s.removePlayer);
  const movePlayer = useStore((s) => s.movePlayer);
  const toPacks = useStore((s) => s.toPacks);

  const invalid = players.length < 3 || players.some((n) => !n.trim());
  const canContinue = players.length >= 3 && !players.some((n) => !n.trim());
  const error =
    players.length < 3 ? 'Kam se kam 3 players chahiye.' : 'Every player needs a name.';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="home" />
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '2px', color: '#ffd166' }}>
        STEP 1 OF 3
      </div>
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>Who's playing?</div>
      <div style={{ fontSize: 13, opacity: 0.75, marginTop: -6 }}>
        Pichli baar wale players yahin hain — edit karo ya naye add karo.
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addPlayerNamed(newName);
          }}
          placeholder="Player name"
          style={{
            flex: 1,
            padding: '14px 16px',
            borderRadius: 999,
            border: '2px solid rgba(255,255,255,.25)',
            background: 'rgba(0,0,0,.25)',
            color: '#fff',
            fontSize: 15,
            fontWeight: 700,
            outline: 'none',
          }}
        />
        <div
          onClick={() => addPlayerNamed(newName)}
          style={{
            padding: '14px 20px',
            borderRadius: 999,
            background: '#00e0d0',
            color: '#0d2b2a',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Add
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {players.map((n, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              borderRadius: 18,
              padding: '10px 12px',
              background: 'rgba(255,255,255,.1)',
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                background: COLORS[i % COLORS.length],
                color: '#2b0d3a',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
              }}
            >
              {i + 1}
            </div>
            <input
              value={n}
              onChange={(e) => renamePlayer(i, e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: 16,
                fontWeight: 700,
                outline: 'none',
              }}
            />
            <div onClick={() => movePlayer(i, -1)} style={arrowStyle}>↑</div>
            <div onClick={() => movePlayer(i, 1)} style={arrowStyle}>↓</div>
            <div
              onClick={() => removePlayer(i)}
              style={{ ...arrowStyle, background: 'rgba(255,46,147,.35)' }}
            >
              ✕
            </div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.8 }}>
        {players.length} players · min 3, max 15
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
        onClick={toPacks}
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

const arrowStyle: React.CSSProperties = {
  padding: '6px 10px',
  borderRadius: 10,
  background: 'rgba(255,255,255,.12)',
  cursor: 'pointer',
  fontWeight: 800,
};
