import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  TENURE_CHAPTERS,
  getCompletedChaptersCount,
} from '../data/tenureArchiveData';
import { marioSfx } from '../utils/marioAudio';
import { ChapterDetailView } from './tenure/ChapterDetailView';
import { GameHud } from './tenure/GameHud';
import {
  PixelCloud,
  PixelCoin,
  PixelLock,
  PixelMushroom,
  PixelStar,
  PowerUpIcon,
} from './tenure/PixelArt';
import { TenureTimeline } from './tenure/TenureTimeline';
import './HomeAbout.css';
import './tenure/Tenures.css';
import './tenure/TenureArchive.css';

function Tenures() {
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [warpingTo, setWarpingTo] = useState(null);
  const [coins, setCoins] = useState(4);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const detailAnchorRef = useRef(null);
  const stageRef = useRef(null);
  const warpTimerRef = useRef(null);

  const selectedIndex = TENURE_CHAPTERS.findIndex(
    (c) => c.id === selectedChapterId
  );
  const selectedChapter =
    selectedIndex >= 0 ? TENURE_CHAPTERS[selectedIndex] : null;
  const prevChapter =
    selectedIndex > 0 ? TENURE_CHAPTERS[selectedIndex - 1] : null;
  const nextChapter =
    selectedIndex >= 0 && selectedIndex < TENURE_CHAPTERS.length - 1
      ? TENURE_CHAPTERS[selectedIndex + 1]
      : null;

  const completedCount = getCompletedChaptersCount(TENURE_CHAPTERS);

  const clearWarpTimer = () => {
    if (warpTimerRef.current !== null) {
      window.clearTimeout(warpTimerRef.current);
      warpTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearWarpTimer();
  }, []);

  const handleBackToTimeline = useCallback(() => {
    clearWarpTimer();
    marioSfx.backOut(sfxEnabled);
    setWarpingTo(null);
    setSelectedChapterId(null);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [sfxEnabled]);

  useEffect(() => {
    if (!selectedChapter) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleBackToTimeline();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedChapter, handleBackToTimeline]);

  const handleSelectChapter = (chapter) => {
    if (selectedChapterId === chapter.id) {
      detailAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }

    clearWarpTimer();
    marioSfx.warpPipe(sfxEnabled);
    setCoins((prev) => prev + 1);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setSelectedChapterId(chapter.id);
      window.requestAnimationFrame(() => {
        detailAnchorRef.current?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      });
      return;
    }

    setWarpingTo(chapter);
    warpTimerRef.current = window.setTimeout(() => {
      setSelectedChapterId(chapter.id);
      setWarpingTo(null);
      window.requestAnimationFrame(() => {
        detailAnchorRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }, 340);
  };

  const handleHitQuestionBlock = () => {
    marioSfx.coin(sfxEnabled);
    setCoins((prev) => prev + 1);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    if (next) {
      marioSfx.powerUp(true);
    }
  };

  const worldStyle = selectedChapter
    ? { '--level-bg': selectedChapter.levelBg }
    : undefined;

  return (
    <section
      id="tenures"
      className="tenure-page tenure-archive-page tab-panel tab-enter"
      data-tab="tenures"
      aria-label="GDG Tenure Archive"
    >
      <header className="tenure-hero">
        <div className="tenure-hero-inner">
          <div className="tenure-club-pill">
            <span>★ GOOGLE DEVELOPER GROUPS (GDG) • TENURE ARCHIVE ★</span>
          </div>
          <h1>TENURE ARCHIVE &amp; JOURNEY</h1>
          <p>
            Travel through every world of GDG on Campus RCPIT — from Chapter 01
            (2023–24) to the upcoming adventure in 2026–27.
          </p>
        </div>
      </header>

      <section
        ref={stageRef}
        className={`mario-world-section ${
          selectedChapter ? 'mario-world-section--level' : ''
        }`}
        style={worldStyle}
        aria-labelledby="tenure-archive-heading"
      >
        {/* Mario Level Transition Splash */}
        {warpingTo && (
          <div className="level-warp-overlay" role="status" aria-live="polite">
            {warpingTo.status === 'upcoming' ? (
              <PixelLock size={44} />
            ) : (
              <PixelMushroom size={44} />
            )}
            <div className="level-warp-world">
              {warpingTo.levelCode} • {warpingTo.worldCode}
            </div>
            <div className="level-warp-title">{warpingTo.year}</div>
            <div className="level-warp-sub">
              {warpingTo.status === 'upcoming'
                ? 'CHECKING MYSTERY CASTLE GATE...'
                : `ENTERING ${warpingTo.title.toUpperCase()}...`}
            </div>
          </div>
        )}

        {/* Decorative Pixel Scenery */}
        <div className="mario-scenery" aria-hidden="true">
          {!selectedChapter && (
            <>
              <PixelCloud width={118} className="scenery-cloud scenery-cloud--1" />
              <PixelCloud width={104} className="scenery-cloud scenery-cloud--2" />
              <PixelCloud width={92} className="scenery-cloud scenery-cloud--3" />
            </>
          )}
          <div className="scenery-float scenery-float--coin-1">
            <PixelCoin size={24} />
          </div>
          <div className="scenery-float scenery-float--coin-2">
            <PixelCoin size={22} />
          </div>
          <div className="scenery-float scenery-float--star-1">
            <PixelStar size={24} />
          </div>
          <div className="scenery-float scenery-float--star-2">
            <PixelStar size={22} />
          </div>
        </div>

        <div className="mario-stage-container">
          <GameHud
            statLabel="ARCHIVE"
            statValue="2023–27"
            worldLabel={selectedChapter ? selectedChapter.levelCode : 'TIMELINE'}
            coins={coins}
            extraStat={{
              label: 'CHAPTERS',
              value: `${completedCount}/${TENURE_CHAPTERS.length}`,
            }}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
            onHitQuestionBlock={handleHitQuestionBlock}
          />

          <TenureTimeline
            chapters={TENURE_CHAPTERS}
            activeChapterId={selectedChapterId}
            onSelectChapter={handleSelectChapter}
          />

          <div ref={detailAnchorRef}>
            {!selectedChapter ? (
              <>
                <header className="world-header">
                  <div className="world-banner-badge">
                    <PixelMushroom size={18} />
                    <span>SELECT A TENURE CHAPTER TO EXPLORE</span>
                  </div>
                  <h2 id="tenure-archive-heading" className="world-title">
                    CHOOSE YOUR CHAPTER
                  </h2>
                  <p className="world-subtitle">
                    Click any node on the timeline above or choose a chapter
                    cartridge below to inspect its archive sections. Official
                    historical records will fill each placeholder slot as they
                    are confirmed.
                  </p>
                </header>

                <div className="archive-chapters-grid">
                  {TENURE_CHAPTERS.map((chapter) => {
                    const isUpcoming = chapter.status === 'upcoming';
                    return (
                      <div key={chapter.id} className="domain-card-wrap">
                        <div className="domain-hover-coin" aria-hidden="true">
                          <PixelCoin size={26} />
                        </div>

                        <button
                          type="button"
                          className={`domain-head-card archive-chapter-card ${
                            isUpcoming ? 'is-upcoming' : ''
                          }`}
                          style={{ '--card-accent': chapter.accentColor }}
                          onClick={() => handleSelectChapter(chapter)}
                          aria-label={`Open ${chapter.levelCode} ${chapter.worldCode} (${chapter.year})`}
                        >
                          <div className="domain-card-top">
                            <span className="domain-world-tag">
                              {chapter.levelCode} • {chapter.worldCode}
                            </span>
                            {isUpcoming ? (
                              <PixelLock size={22} />
                            ) : (
                              <PowerUpIcon type={chapter.powerUp} size={22} />
                            )}
                          </div>

                          <div className="domain-card-body">
                            <div className="domain-avatar-row">
                              <div
                                className="archive-card-icon-box"
                                aria-hidden="true"
                              >
                                {isUpcoming ? (
                                  <PixelLock size={30} />
                                ) : (
                                  <PowerUpIcon
                                    type={chapter.powerUp}
                                    size={32}
                                  />
                                )}
                              </div>

                              <div className="domain-head-identity">
                                <h3 className="domain-head-name">
                                  {chapter.year}
                                </h3>
                                <span className="domain-head-role">
                                  {chapter.statusLabel}
                                </span>
                              </div>
                            </div>

                            <p className="domain-head-desc">
                              {isUpcoming
                                ? 'The Next Adventure — team roster, milestones, events, and gallery stay locked until official release.'
                                : chapter.overview}
                            </p>
                          </div>

                          <div className="domain-card-footer">
                            <span className="domain-squad-count">
                              {chapter.worldCode}
                            </span>
                            <span
                              className={`domain-enter-cta ${
                                isUpcoming ? 'archive-enter-cta--soon' : ''
                              }`}
                            >
                              {isUpcoming ? 'PREVIEW ▶' : 'OPEN LEVEL ▶'}
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <ChapterDetailView
                chapter={selectedChapter}
                prevChapter={prevChapter}
                nextChapter={nextChapter}
                onSelectChapter={handleSelectChapter}
                onBack={handleBackToTimeline}
              />
            )}
          </div>
        </div>

        <div className="mario-ground-strip" aria-hidden="true" />
      </section>
    </section>
  );
}

export default Tenures;
