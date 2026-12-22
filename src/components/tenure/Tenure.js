import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TENURES } from '../../data/tenures';
import TenureHero from './TenureHero';
import TimelineProgression from './TimelineProgression';
import WorldCard from './WorldCard';
import UpcomingWorld from './UpcomingWorld';
import TenureModal from './TenureModal';
import UpcomingModal from './UpcomingModal';
import CoinPopLayer from './CoinPopLayer';
import './tenure.css';

function Tenure() {
  const completedTenures = useMemo(
    () => TENURES.filter((t) => t.status === 'completed'),
    []
  );
  const upcomingTenure = useMemo(
    () => TENURES.find((t) => t.status === 'upcoming'),
    []
  );

  const [activeNodeId, setActiveNodeId] = useState(completedTenures[0]?.id ?? '');
  const [highlightedId, setHighlightedId] = useState(null);
  const [activeModalIndex, setActiveModalIndex] = useState(null);
  const [isUpcomingOpen, setIsUpcomingOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [coinPops, setCoinPops] = useState([]);

  const highlightTimerRef = useRef(null);
  const popIdRef = useRef(0);

  const spawnCoinPop = useCallback(
    (targetEl, label = '★') => {
      if (!targetEl || motionPaused) return;
      const rect = targetEl.getBoundingClientRect();
      const id = ++popIdRef.current;
      const pop = {
        id,
        label,
        x: rect.left + rect.width / 2,
        y: Math.max(8, rect.top - 4),
      };
      setCoinPops((prev) => [...prev, pop]);
      window.setTimeout(() => {
        setCoinPops((prev) => prev.filter((item) => item.id !== id));
      }, 700);
    },
    [motionPaused]
  );

  const handleJump = useCallback(
    (anchorId, tenureId, triggerEl) => {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({
          behavior: motionPaused ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      if (tenureId) {
        setActiveNodeId(tenureId);
        setHighlightedId(tenureId);
        window.clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedId(null);
        }, 1600);
      }
      if (triggerEl) {
        spawnCoinPop(triggerEl, '★');
      }
    },
    [motionPaused, spawnCoinPop]
  );

  // Sync URL hash for deep links like #timeline, #tenure-2024-25
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      if (!hash) return;
      const match = TENURES.find((t) => t.anchor === hash);
      if (hash === 'timeline' || match) {
        window.requestAnimationFrame(() => {
          handleJump(hash, match?.id ?? null, null);
        });
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.clearTimeout(highlightTimerRef.current);
    };
  }, [handleJump]);

  const handleExploreCompleted = useCallback(
    (tenure) => {
      const idx = completedTenures.findIndex((t) => t.id === tenure.id);
      if (idx !== -1) {
        setIsUpcomingOpen(false);
        setActiveModalIndex(idx);
      }
    },
    [completedTenures]
  );

  const handleExploreUpcoming = useCallback(() => {
    setActiveModalIndex(null);
    setIsUpcomingOpen(true);
  }, []);

  return (
    <section
      id="tenures"
      className={`tenures-section${motionPaused ? ' ta-reduced-motion' : ''}`}
      aria-labelledby="tenures-title"
    >
      <div className="ta-motion-bar">
        <button
          type="button"
          className="ta-motion-btn"
          aria-pressed={motionPaused}
          onClick={() => setMotionPaused((prev) => !prev)}
        >
          {motionPaused ? '▶ Motion' : '❚❚ Motion'}
        </button>
      </div>

      <TenureHero tenures={TENURES} onJump={handleJump} />

      <TimelineProgression
        tenures={TENURES}
        activeId={activeNodeId}
        onSelect={handleJump}
      />

      <div className="ta-container">
        <div className="ta-section-head">
          <div>
            <div className="ta-eyebrow ta-mono">02 / COMPLETED TENURES</div>
            <h2>
              Three worlds <em>cleared.</em>
            </h2>
          </div>
          <p>
            Every chapter built the platform for the next. Open any level to view the
            full team, milestones, and photo gallery.
          </p>
        </div>

        <div className="ta-worlds-list">
          {completedTenures.map((tenure) => (
            <WorldCard
              key={tenure.id}
              tenure={tenure}
              isHighlighted={highlightedId === tenure.id}
              onExplore={handleExploreCompleted}
            />
          ))}
        </div>
      </div>

      {upcomingTenure && (
        <UpcomingWorld
          tenure={upcomingTenure}
          isHighlighted={highlightedId === upcomingTenure.id}
          onExplore={handleExploreUpcoming}
          onCoinPop={spawnCoinPop}
        />
      )}

      {activeModalIndex !== null && (
        <TenureModal
          tenures={completedTenures}
          activeIndex={activeModalIndex}
          onNavigate={setActiveModalIndex}
          onClose={() => setActiveModalIndex(null)}
        />
      )}

      {isUpcomingOpen && upcomingTenure && (
        <UpcomingModal
          tenure={upcomingTenure}
          isOpen={isUpcomingOpen}
          onClose={() => setIsUpcomingOpen(false)}
        />
      )}

      <CoinPopLayer pops={coinPops} />
    </section>
  );
}

export default Tenure;
