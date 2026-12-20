import React, { useCallback, useEffect, useRef, useState } from 'react';
import { TEAM_DOMAINS } from '../../data/teamData';
import { marioSfx } from '../../utils/marioAudio';
import { DomainHeadCard } from './DomainHeadCard';
import { DomainLevelView } from './DomainLevelView';
import { GameHud } from './GameHud';
import {
  PixelCloud,
  PixelCoin,
  PixelMushroom,
  PixelStar,
} from './PixelArt';

export function TeamSection() {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [warpingTo, setWarpingTo] = useState(null);
  const [coins, setCoins] = useState(7);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const sectionRef = useRef(null);
  const warpTimerRef = useRef(null);

  const clearWarpTimer = () => {
    if (warpTimerRef.current !== null) {
      window.clearTimeout(warpTimerRef.current);
      warpTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearWarpTimer();
  }, []);

  const handleReturnToWorldMap = useCallback(() => {
    clearWarpTimer();
    marioSfx.backOut(sfxEnabled);
    setWarpingTo(null);
    setSelectedDomain(null);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [sfxEnabled]);

  useEffect(() => {
    if (!selectedDomain) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleReturnToWorldMap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDomain, handleReturnToWorldMap]);

  const handleSelectDomain = (domain) => {
    clearWarpTimer();
    marioSfx.warpPipe(sfxEnabled);
    setCoins((prev) => prev + 1);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setSelectedDomain(domain);
      sectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    setWarpingTo(domain);
    warpTimerRef.current = window.setTimeout(() => {
      setSelectedDomain(domain);
      setWarpingTo(null);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 360);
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

  const worldStyle = selectedDomain
    ? { '--level-bg': selectedDomain.levelBg }
    : undefined;

  return (
    <section
      ref={sectionRef}
      id="team-members"
      className={`mario-world-section ${
        selectedDomain ? 'mario-world-section--level' : ''
      }`}
      style={worldStyle}
      aria-labelledby="team-world-heading"
    >
      {/* Mario Level Transition Splash */}
      {warpingTo && (
        <div className="level-warp-overlay" role="status" aria-live="polite">
          <PixelMushroom size={44} />
          <div className="level-warp-world">{warpingTo.worldCode}</div>
          <div className="level-warp-title">{warpingTo.levelTitle}</div>
          <div className="level-warp-sub">
            WARPING TO {warpingTo.domainName.toUpperCase()}...
          </div>
        </div>
      )}

      {/* Decorative Pixel Scenery */}
      <div className="mario-scenery" aria-hidden="true">
        {!selectedDomain && (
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
          worldLabel={selectedDomain ? selectedDomain.worldCode : 'WORLD MAP'}
          coins={coins}
          sfxEnabled={sfxEnabled}
          onToggleSfx={handleToggleSfx}
          onHitQuestionBlock={handleHitQuestionBlock}
        />

        {!selectedDomain ? (
          <>
            <header className="world-header">
              <div className="world-banner-badge">
                <PixelMushroom size={18} />
                <span>SELECT A GDG DOMAIN LEVEL TO EXPLORE</span>
              </div>
              <h2 id="team-world-heading" className="world-title">
                MEET THE GDG TEAM
              </h2>
              <p className="world-subtitle">
                Welcome to the Google Developer Groups (GDG) Kingdom! Click any
                domain card below to enter its Mario game level and meet the
                GDG Members powering our GDG Journey.
              </p>
            </header>

            <div className="domain-heads-grid">
              {TEAM_DOMAINS.map((domain) => (
                <DomainHeadCard
                  key={domain.id}
                  domain={domain}
                  onSelect={handleSelectDomain}
                />
              ))}
            </div>
          </>
        ) : (
          <DomainLevelView
            domain={selectedDomain}
            onBack={handleReturnToWorldMap}
          />
        )}
      </div>

      {/* Pixel Brick & Grass Ground Strip */}
      <div className="mario-ground-strip" aria-hidden="true" />
    </section>
  );
}
