import { useStore } from '../store';
import type { Route } from '../types';

// A curved "return" arrow back button, shown at the top-left of navigation
// and setup screens. `to` is the screen it returns to.
export function Back({ to }: { to: Route }) {
  const go = useStore((s) => s.go);
  return (
    <div
      onClick={() => go(to)}
      aria-label="Back"
      style={{
        alignSelf: 'flex-start',
        width: 44,
        height: 44,
        borderRadius: 999,
        background: 'rgba(255,255,255,.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5 L4 10 L9 15" />
        <path d="M4 10 H14 a6 6 0 0 1 6 6 v2" />
      </svg>
    </div>
  );
}
