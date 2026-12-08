import { ON, OFF } from '../data/packs';

export function Toggle({
  on,
  onClick,
  size = 'md',
}: {
  on: boolean;
  onClick: () => void;
  size?: 'sm' | 'md';
}) {
  const w = size === 'sm' ? 52 : 56;
  const h = size === 'sm' ? 30 : 32;
  const knob = size === 'sm' ? 22 : 24;
  return (
    <div
      onClick={onClick}
      style={{
        minWidth: w,
        height: h,
        borderRadius: 999,
        padding: 4,
        cursor: 'pointer',
        background: on ? ON : OFF,
        display: 'flex',
        justifyContent: on ? 'flex-end' : 'flex-start',
        transition: 'background .15s',
      }}
    >
      <div style={{ width: knob, height: knob, borderRadius: 999, background: '#fff' }} />
    </div>
  );
}
