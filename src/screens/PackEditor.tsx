import { useStore } from '../store';
import { Back } from '../components/Back';
import { FREDOKA } from '../theme';

const inputStyle: React.CSSProperties = {
  border: '2px solid rgba(255,255,255,.25)',
  background: 'rgba(0,0,0,.25)',
  color: '#fff',
  outline: 'none',
};

export function PackEditor() {
  const draft = useStore((s) => s.draft);
  const draftWord = useStore((s) => s.draftWord);
  const pasteText = useStore((s) => s.pasteText);
  const setDraftName = useStore((s) => s.setDraftName);
  const setDraftWord = useStore((s) => s.setDraftWord);
  const addDraftWord = useStore((s) => s.addDraftWord);
  const removeDraftWord = useStore((s) => s.removeDraftWord);
  const setPaste = useStore((s) => s.setPaste);
  const importPaste = useStore((s) => s.importPaste);
  const saveDraft = useStore((s) => s.saveDraft);
  const go = useStore((s) => s.go);

  const count = draft ? draft.words.length : 0;
  const canSave = !!(draft && draft.name.trim() && draft.words.length >= 6);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Back to="packs" />
      <div style={{ fontFamily: FREDOKA, fontSize: 30, fontWeight: 700 }}>
        {draft && draft.id ? 'Edit category' : 'New category'}
      </div>

      <input
        value={draft ? draft.name : ''}
        onChange={(e) => setDraftName(e.target.value)}
        placeholder="Category name"
        style={{ ...inputStyle, padding: '14px 16px', borderRadius: 18, fontSize: 16, fontWeight: 800 }}
      />

      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={draftWord}
          onChange={(e) => setDraftWord(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addDraftWord();
            }
          }}
          placeholder="Add a word"
          style={{ ...inputStyle, flex: 1, padding: '14px 16px', borderRadius: 999, fontSize: 15, fontWeight: 700 }}
        />
        <div
          onClick={addDraftWord}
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

      <textarea
        value={pasteText}
        onChange={(e) => setPaste(e.target.value)}
        placeholder="Or paste a list — one word per line / comma separated"
        style={{
          ...inputStyle,
          minHeight: 90,
          padding: '14px 16px',
          borderRadius: 18,
          fontSize: 14,
          fontWeight: 700,
          resize: 'vertical',
        }}
      />
      <div
        onClick={importPaste}
        style={{
          padding: 12,
          borderRadius: 999,
          background: 'rgba(255,255,255,.14)',
          textAlign: 'center',
          fontWeight: 800,
          cursor: 'pointer',
        }}
      >
        Import list
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {draft?.words.map((w, i) => (
          <div
            key={i}
            onClick={() => removeDraftWord(i)}
            style={{
              padding: '8px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,.16)',
              fontSize: 13,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {w} ✕
          </div>
        ))}
      </div>

      <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.8 }}>
        {count} words · need at least 6 to play
      </div>

      <div
        onClick={saveDraft}
        style={{
          borderRadius: 999,
          padding: 16,
          textAlign: 'center',
          fontFamily: FREDOKA,
          fontSize: 20,
          fontWeight: 700,
          cursor: 'pointer',
          background: canSave ? '#00e0d0' : 'rgba(255,255,255,.12)',
          color: canSave ? '#0d2b2a' : 'rgba(255,255,255,.4)',
        }}
      >
        Save category
      </div>
      <div
        onClick={() => go('packs')}
        style={{ textAlign: 'center', fontWeight: 800, cursor: 'pointer', opacity: 0.8 }}
      >
        Cancel
      </div>
    </div>
  );
}
