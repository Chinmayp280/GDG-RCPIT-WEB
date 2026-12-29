import { useEffect, useRef, useState } from 'react';
import SvgSymbols from './components/SvgSymbols';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Tenure from './components/tenure/Tenure';
import { EventsSection, TeamSection } from './components/TeamEvents';
import Footer from './components/Footer';
import { galleryData } from './data/galleryData';

const PAGE_TITLES = {
  home: 'GDG on Campus RCPIT',
  about: 'About · GDG on Campus RCPIT',
  team: 'Team · GDG on Campus RCPIT',
  events: 'Events · GDG on Campus RCPIT',
  tenures: 'Tenures · GDG on Campus RCPIT',
  photos: 'Photos · GDG on Campus RCPIT',
  game: 'Mini Games · GDG on Campus RCPIT',
};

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

const ACTIVE_TABS = new Set(['home', 'about', 'team', 'events', 'tenures', 'photos', 'game']);

function getTabFromHash() {
  const raw = (window.location.hash || '#top').slice(1).toLowerCase();
  const mapped = HASH_TO_TAB[raw] || 'home';
  return ACTIVE_TABS.has(mapped) ? mapped : 'home';
}

const GAME_ITEMS = [
  { id: 'coin', symbol: '#coin', label: 'Coin', points: 10, accent: '#fbd000' },
  { id: 'mushroom', symbol: '#mushroom', label: 'Power-Up', points: 15, accent: '#ff4b47' },
  { id: 'star', symbol: '#star', label: 'Super Star', points: 25, accent: '#43b047' },
  { id: 'shell', symbol: '#shell', label: 'Shell Hazard', points: -10, accent: '#5c94fc' },
];

function PhotosSection() {
  const [filter, setFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const dialogRef = useRef(null);

  const filteredItems = galleryData.filter((item) => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedItem && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog.open) {
      dialog.close();
    }
  }, [selectedItem]);

  return (
    <section
      id="photos"
      className="section photos-section tab-panel tab-enter"
      data-tab="photos"
      aria-labelledby="photos-title"
    >
      <div className="section-head">
        <div>
          <div className="eyebrow mono">CAMPUS ARCHIVE · GDG RCPIT</div>
          <h2 id="photos-title">
            Photos &amp; <em>Reels.</em>
          </h2>
        </div>
        <div className="photos-filters" role="tablist" aria-label="Filter gallery">
          {[
            { id: 'all', label: 'All' },
            { id: 'photo', label: 'Photos' },
            { id: 'reel', label: 'Reels' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={`filter-pill mono${filter === tab.id ? ' active' : ''}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="photos-grid">
        {filteredItems.map((item) => {
          const isReel = item.type === 'reel';
          return (
            <button
              key={item.id}
              type="button"
              className="photo-card"
              onClick={() => setSelectedItem(item)}
            >
              <div className="photo-thumb">
                <img src={item.poster || item.src} alt={item.title} loading="lazy" />
                <span className={`slider-badge mono${isReel ? ' reel' : ''}`}>
                  {isReel ? '▶ REEL' : '★ PHOTO'}
                </span>
              </div>
              <div className="photo-meta">
                <div className="photo-event mono">
                  {item.event} · {item.category}
                </div>
                <h3>{item.title}</h3>
                <p>{item.info}</p>
                <div className="photo-footer mono">
                  <span>{item.location}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="gdg-dialog"
        aria-labelledby="photo-modal-title"
        onClose={() => setSelectedItem(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
      >
        <button
          type="button"
          className="close-dialog"
          aria-label="Close photo preview"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        {selectedItem && (
          <div style={{ '--accent': selectedItem.type === 'reel' ? '#ff4b47' : '#fbd000' }}>
            <div className="media-modal-box">
              <img src={selectedItem.poster || selectedItem.src} alt={selectedItem.title} />
            </div>
            <div className="profile-label mono">
              {selectedItem.type.toUpperCase()} · {selectedItem.category.toUpperCase()} ·{' '}
              {selectedItem.event.toUpperCase()}
            </div>
            <h2 className="profile-title" id="photo-modal-title">
              {selectedItem.title}
            </h2>
            <div className="mono">
              LOCATION: {selectedItem.location} &nbsp;·&nbsp; DATE: {selectedItem.date}
            </div>
            <p className="profile-bio">{selectedItem.info}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

const MEMORY_SYMBOLS = [
  { id: 'coin', symbol: '#coin', label: 'Coin' },
  { id: 'mushroom', symbol: '#mushroom', label: 'Mushroom' },
  { id: 'star', symbol: '#star', label: 'Star' },
  { id: 'flower', symbol: '#flower', label: 'Fire Flower' },
];

const QUIZ_QUESTIONS = [
  {
    q: 'Which power-up gives +25 points in Coin Dash?',
    options: ['Coin', 'Super Star', 'Green Shell'],
    answer: 1,
  },
  {
    q: 'What does GDG stand for?',
    options: ['Google Developer Groups', 'Global Design Guild', 'Game Dev Group'],
    answer: 0,
  },
  {
    q: 'Which symbol is the hazard to avoid in Coin Dash?',
    options: ['Mushroom', 'Question Block', 'Green Shell'],
    answer: 2,
  },
  {
    q: 'Where is GDG on Campus RCPIT located?',
    options: ['Pune', 'Shirpur', 'Mumbai'],
    answer: 1,
  },
  {
    q: 'What is the main color of the GDG RCPIT ticker banner?',
    options: ['Red', 'Purple', 'Teal'],
    answer: 0,
  },
];

function createShuffledDeck() {
  const deck = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS].map((item, idx) => ({
    ...item,
    uid: `${item.id}-${idx}`,
  }));
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function MiniGameSection() {
  const [activeGame, setActiveGame] = useState('dash');

  // Game 1: Coin Dash
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = Number(window.localStorage.getItem('gdg_rcpit_best_score') || 0);
    return Number.isFinite(saved) ? saved : 0;
  });
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeTile, setActiveTile] = useState(null);
  const [lastHit, setLastHit] = useState('Hit the blocks to collect coins & power-ups!');

  // Game 2: Memory Match
  const [cards, setCards] = useState(createShuffledDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  // Game 3: Power-Up Quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    if (!playing || activeGame !== 'dash') return undefined;
    if (timeLeft <= 0) {
      setPlaying(false);
      setActiveTile(null);
      setBestScore((prev) => {
        const next = Math.max(prev, score);
        window.localStorage.setItem('gdg_rcpit_best_score', String(next));
        return next;
      });
      return undefined;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, timeLeft, score, activeGame]);

  useEffect(() => {
    if (!playing || activeGame !== 'dash') return undefined;

    const spawn = () => {
      const slot = Math.floor(Math.random() * 9);
      const item = GAME_ITEMS[Math.floor(Math.random() * GAME_ITEMS.length)];
      setActiveTile({ slot, item });
    };

    spawn();
    const spawner = window.setInterval(spawn, 800);
    return () => window.clearInterval(spawner);
  }, [playing, activeGame]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setPlaying(true);
    setLastHit('Go! Tap coins & stars, avoid green shells!');
  };

  const handleTileClick = (index) => {
    if (!playing || !activeTile || activeTile.slot !== index) return;
    const { item } = activeTile;
    setScore((prev) => Math.max(0, prev + item.points));
    setLastHit(
      item.points > 0
        ? `+${item.points} ${item.label}!`
        : `${item.points} ${item.label}! Watch out!`
    );
    setActiveTile(null);
  };

  const resetMemory = () => {
    setCards(createShuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const handleCardClick = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(cards[idx].id)) {
      return;
    }
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;
      if (cards[first].id === cards[second].id) {
        setMatched((prev) => [...prev, cards[first].id]);
        setFlipped([]);
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const handleQuizAnswer = (choiceIdx) => {
    if (quizDone) return;
    if (choiceIdx === QUIZ_QUESTIONS[quizIndex].answer) {
      setQuizScore((s) => s + 1);
    }
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQuizIndex((i) => i + 1);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizDone(false);
  };

  return (
    <section
      id="game"
      className="section game-section tab-panel tab-enter"
      data-tab="game"
      aria-labelledby="game-title"
    >
      <div className="section-head">
        <div>
          <div className="eyebrow mono">ARCADE ZONE · 3 MINI GAMES</div>
          <h2 id="game-title">
            Mini <em>Games.</em>
          </h2>
        </div>
        <div className="photos-filters" role="tablist" aria-label="Choose a mini game">
          {[
            { id: 'dash', label: '1. Coin Dash' },
            { id: 'memory', label: '2. Memory Match' },
            { id: 'quiz', label: '3. Power-Up Quiz' },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={activeGame === g.id}
              className={`filter-pill mono${activeGame === g.id ? ' active' : ''}`}
              onClick={() => setActiveGame(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {activeGame === 'dash' && (
        <>
          <div className="game-hud mono">
            <div className="hud-pill">SCORE: {score}</div>
            <div className="hud-pill">BEST: {bestScore}</div>
            <div className="hud-pill">TIME: {timeLeft}s</div>
            <button type="button" className="primary" onClick={startGame}>
              <span className="question-mini">?</span>
              {playing ? 'Restart' : 'Start Game'}
            </button>
          </div>

          <div className="game-board" role="grid" aria-label="Coin Dash arcade grid">
            {Array.from({ length: 9 }, (_, index) => {
              const isActive = playing && activeTile && activeTile.slot === index;
              return (
                <button
                  key={index}
                  type="button"
                  className={`game-tile${isActive ? ' active' : ''}`}
                  style={isActive ? { '--tile-accent': activeTile.item.accent } : undefined}
                  onClick={() => handleTileClick(index)}
                  aria-label={
                    isActive
                      ? `${activeTile.item.label} (${activeTile.item.points} points)`
                      : 'Empty block'
                  }
                >
                  <svg aria-hidden="true">
                    <use href={isActive ? activeTile.item.symbol : '#block'} />
                  </svg>
                </button>
              );
            })}
          </div>

          <div className="game-status mono" aria-live="polite">
            {lastHit}
          </div>
        </>
      )}

      {activeGame === 'memory' && (
        <>
          <div className="game-hud mono">
            <div className="hud-pill">MOVES: {moves}</div>
            <div className="hud-pill">
              PAIRS: {matched.length} / {MEMORY_SYMBOLS.length}
            </div>
            <button type="button" className="primary" onClick={resetMemory}>
              <span className="question-mini">?</span>
              New Deck
            </button>
          </div>

          <div className="memory-board" role="grid" aria-label="Memory Match cards">
            {cards.map((card, idx) => {
              const isOpen = flipped.includes(idx) || matched.includes(card.id);
              return (
                <button
                  key={card.uid}
                  type="button"
                  className={`game-tile${isOpen ? ' active' : ''}`}
                  onClick={() => handleCardClick(idx)}
                  aria-label={isOpen ? card.label : 'Hidden card'}
                >
                  <svg aria-hidden="true">
                    <use href={isOpen ? card.symbol : '#block'} />
                  </svg>
                </button>
              );
            })}
          </div>

          <div className="game-status mono" aria-live="polite">
            {matched.length === MEMORY_SYMBOLS.length
              ? `You matched all pairs in ${moves} moves!`
              : 'Flip two blocks to match all 4 power-up pairs.'}
          </div>
        </>
      )}

      {activeGame === 'quiz' && (
        <div className="quiz-box">
          {quizDone ? (
            <div className="quiz-result">
              <div className="eyebrow mono">QUIZ COMPLETE</div>
              <h3>
                You scored {quizScore} / {QUIZ_QUESTIONS.length}!
              </h3>
              <button type="button" className="primary" onClick={resetQuiz}>
                <span className="question-mini">?</span>
                Play Again
              </button>
            </div>
          ) : (
            <>
              <div className="game-hud mono">
                <div className="hud-pill">
                  QUESTION {quizIndex + 1} / {QUIZ_QUESTIONS.length}
                </div>
                <div className="hud-pill">SCORE: {quizScore}</div>
              </div>
              <h3 className="quiz-question">{QUIZ_QUESTIONS[quizIndex].q}</h3>
              <div className="quiz-options">
                {QUIZ_QUESTIONS[quizIndex].options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    className="quiz-option"
                    onClick={() => handleQuizAnswer(idx)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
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

  useEffect(() => {
    document.title = PAGE_TITLES[activeTab] || 'GDG on Campus RCPIT';
  }, [activeTab]);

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
        {activeTab === 'home' && (
          <Home
            onExploreAbout={() => handleNavigate('about')}
            onMeetPlayers={() => handleNavigate('team')}
          />
        )}
        {activeTab === 'about' && <About />}
        {activeTab === 'team' && <TeamSection />}
        {activeTab === 'events' && <EventsSection />}
        {activeTab === 'tenures' && <Tenure />}
        {activeTab === 'photos' && <PhotosSection />}
        {activeTab === 'game' && <MiniGameSection />}
      </main>
      <Footer onBackToHome={() => handleNavigate('home')} />
    </>
  );
}

export default App;
