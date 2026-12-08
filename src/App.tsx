import { useEffect } from 'react';
import { useStore } from './store';
import { BG_FIELD } from './theme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { Home } from './screens/Home';
import { HowToPlay } from './screens/HowToPlay';
import { Players } from './screens/Players';
import { PackSelect } from './screens/PackSelect';
import { Options } from './screens/Options';
import { Reveal } from './screens/Reveal';
import { Clues } from './screens/Clues';
import { Discuss } from './screens/Discuss';
import { Vote } from './screens/Vote';
import { Result } from './screens/Result';
import { Guess } from './screens/Guess';
import { Scoreboard } from './screens/Scoreboard';
import { Summary } from './screens/Summary';
import { PackLibrary } from './screens/PackLibrary';
import { PackEditor } from './screens/PackEditor';
import { Settings } from './screens/Settings';
import { About } from './screens/About';
import type { Route } from './types';

const SCREENS: Record<Route, () => JSX.Element | null> = {
  home: Home,
  how: HowToPlay,
  players: Players,
  setupPacks: PackSelect,
  options: Options,
  reveal: Reveal,
  clues: Clues,
  discuss: Discuss,
  vote: Vote,
  result: Result,
  guess: Guess,
  scoreboard: Scoreboard,
  summary: Summary,
  packs: PackLibrary,
  packEdit: PackEditor,
  settings: Settings,
  about: About,
};

export default function App() {
  const route = useStore((s) => s.route);
  const tickTimer = useStore((s) => s.tickTimer);

  // One 1-second interval drives every timer (social pressure only).
  useEffect(() => {
    const t = setInterval(() => tickTimer(), 1000);
    return () => clearInterval(t);
  }, [tickTimer]);

  const Screen = SCREENS[route] ?? Home;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: BG_FIELD,
        display: 'flex',
        justifyContent: 'center',
        padding: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 470,
          minHeight: '100vh',
          background: 'rgba(255,255,255,.06)',
          backdropFilter: 'blur(2px)',
          borderLeft: '2px solid rgba(255,255,255,.12)',
          borderRight: '2px solid rgba(255,255,255,.12)',
          padding: '22px 20px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          color: '#fff',
        }}
      >
        <Header />
        <Screen />
        <Footer />
      </div>
    </div>
  );
}
