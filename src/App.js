import { useEffect, useState } from 'react';
import SvgSymbols from './components/SvgSymbols';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Tenure from './components/tenure/Tenure';
import Footer from './components/Footer';

const HASH_TO_TAB = {
  top: 'home',
  home: 'home',
  about: 'about',
  team: 'team',
  events: 'events',
  upcoming: 'upcoming',
  tenures: 'tenures',
  timeline: 'tenures',
  'tenure-2023-24': 'tenures',
  'tenure-2024-25': 'tenures',
  'tenure-2025-26': 'tenures',
  'tenure-2026-27': 'tenures',
  photos: 'photos',
  join: 'join',
  game: 'game',
};

const TAB_TO_HASH = {
  home: 'top',
  about: 'about',
  team: 'team',
  events: 'events',
  upcoming: 'upcoming',
  tenures: 'tenures',
  photos: 'photos',
  join: 'join',
  game: 'game',
};

const ACTIVE_TABS = new Set(['home', 'about', 'tenures']);

function getTabFromHash() {
  const raw = (window.location.hash || '#top').slice(1).toLowerCase();
  const mapped = HASH_TO_TAB[raw] || 'home';
  return ACTIVE_TABS.has(mapped) ? mapped : 'home';
}

function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);

  useEffect(() => {
    const syncFromHash = () => {
      setActiveTab(getTabFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleNavigate = (tab) => {
    const hash = TAB_TO_HASH[tab] || 'top';
    if (window.location.hash !== `#${hash}`) {
      window.history.pushState(null, '', `#${hash}`);
    }

    if (ACTIVE_TABS.has(tab)) {
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const section = document.getElementById(tab);
    if (section) {
      setActiveTab(tab);
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SvgSymbols />
      <Header activeTab={activeTab} onNavigate={handleNavigate} />
      <main id="main">
        {activeTab === 'home' && <Home onExploreAbout={() => handleNavigate('about')} />}
        {activeTab === 'about' && <About />}
        {activeTab === 'tenures' && <Tenure />}
      </main>
      <Footer onBackToHome={() => handleNavigate('home')} />
    </>
  );
}

export default App;
