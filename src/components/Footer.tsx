import { useStore } from '../store';
import type { Route } from '../types';

const LINKS: [string, Route][] = [
  ['Home', 'home'],
  ['Rules', 'how'],
  ['Categories', 'packs'],
  ['About', 'about'],
];

export function Footer() {
  const go = useStore((s) => s.go);
  return (
    <div
      style={{
        marginTop: 'auto',
        display: 'flex',
        justifyContent: 'center',
        gap: 14,
        fontSize: 12,
        fontWeight: 800,
        opacity: 0.6,
      }}
    >
      {LINKS.map(([label, route]) => (
        <div key={route} onClick={() => go(route)} style={{ cursor: 'pointer' }}>
          {label}
        </div>
      ))}
    </div>
  );
}
