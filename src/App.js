import { useEffect, useState } from 'react';
import SvgSymbols from './components/SvgSymbols';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Footer from './components/Footer';

const HASH_TO_TAB = {
  top: 'home',
  home: 'home',
  about: 'about',
  team: 'team',
  events: 'events',
  upcoming: 'upcoming',
  tenures: 'tenures',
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

function getTabFromHash() {
  const raw = (window.location.hash || '#top').slice(1).toLowerCase();
  const mapped = HASH_TO_TAB[raw] || 'home';
  return mapped === 'home' || mapped === 'about' ? mapped : 'home';
}

function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getTabFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (tab) => {
    const hash = TAB_TO_HASH[tab] || 'top';
    if (window.location.hash !== `#${hash}`) {
      window.history.pushState(null, '', `#${hash}`);
    }

    if (tab === 'home' || tab === 'about') {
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
      </main>
      <Footer onBackToHome={() => handleNavigate('home')} />
    </>
  );
}

export default App;
