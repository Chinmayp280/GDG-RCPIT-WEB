import React, { useCallback, useEffect, useRef, useState } from 'react';
import { galleryData } from '../data/galleryData';
import './HomeAbout.css';

function hasPlayableVideo(item) {
  return (
    item.type === 'reel' &&
    (item.hasVideoBlob ||
      String(item.src).startsWith('blob:') ||
      /\.(mp4|webm|mov|m4v|ogv|ogg|mkv|avi)(\?|$)/i.test(String(item.src || '')))
  );
}

function Home({ slides = galleryData, onExploreAbout, onMeetPlayers }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState(null);
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const videoRefs = useRef([]);

  const count = slides.length;

  const goTo = useCallback(
    (nextIndex) => {
      if (!count) return;
      setActiveIndex(((nextIndex % count) + count) % count);
    },
    [count]
  );

  // Sync auto-playing muted preview videos with the active slide
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === activeIndex && !selectedSlide) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
        try {
          vid.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata loads
        }
      }
    });
  }, [activeIndex, selectedSlide]);

  // Auto-advance slider every 4.5s unless reduced motion is preferred or paused
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused || selectedSlide || count < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, selectedSlide, count]);

  // Open/close native preview dialog when a slide is selected
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedSlide) {
      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedSlide]);

  const openModal = (item, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setSelectedSlide(item);
  };

  const handleDialogClose = () => {
    setSelectedSlide(null);
    lastTriggerRef.current?.focus();
  };

  const handleSliderKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handleAboutClick = (e) => {
    if (onExploreAbout) {
      e.preventDefault();
      onExploreAbout();
      return;
    }
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      e.preventDefault();
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTeamClick = (e) => {
    if (onMeetPlayers) {
      e.preventDefault();
      onMeetPlayers();
    }
  };

  return (
    <>
      <section
        id="home"
        className="home-slider-wrap tab-panel tab-enter"
        data-tab="home"
        aria-label="Recent photos and reels slider"
      >
        <div
          className="home-slider"
          id="home-slider"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={handleSliderKeyDown}
        >
          <div className="slider-track" id="slider-track">
            {slides.map((it, i) => {
              const isActive = i === activeIndex;
              const isReel = it.type === 'reel';
              const isVideo = hasPlayableVideo(it) && Boolean(it.src);
              const bgSrc = it.poster || (!isVideo ? it.src : '');

              return (
                <div
                  key={it.id || i}
                  role="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`Open ${it.type}: ${it.title}`}
                  className={`slider-slide clickable${isActive ? ' active' : ''}${
                    isReel && !isVideo ? ' is-reel-anim' : ''
                  }`}
                  onClick={(e) => openModal(it, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openModal(it, e.currentTarget);
                    }
                  }}
                >
                  {bgSrc && <img className="slider-bg" src={bgSrc} alt="" aria-hidden="true" />}
                  {isVideo ? (
                    <video
                      ref={(node) => {
                        videoRefs.current[i] = node;
                      }}
                      className="slider-media"
                      src={it.src}
                      poster={it.poster}
                      muted
                      loop
                      playsInline
                      preload="auto"
                    />
                  ) : (
                    <img className="slider-media" src={it.poster || it.src} alt={it.title} />
                  )}
                  <div className="slider-overlay" />
                  <div className="slider-caption">
                    <div className="slider-kicker">
                      <span className={`slider-badge mono${isReel ? ' reel' : ''}`}>
                        {isReel ? '▶ RECENT REEL' : '★ RECENT PHOTO'}
                      </span>
                      <span className="slider-event mono">
                        {it.event} · {it.category}
                      </span>
                    </div>
                    <h3>{it.title}</h3>
                    <div className="slider-sub mono">
                      📍 {it.location} &nbsp;·&nbsp; 📅 {it.date}
                    </div>
                    {isReel && (
                      <button
                        type="button"
                        className="slider-play-btn mono"
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(it, e.currentTarget);
                        }}
                      >
                        {isVideo ? '▶ Watch Reel (Sound)' : '▶ View Reel'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                className="slider-arrow prev"
                id="slider-prev"
                aria-label="Previous slide"
                onClick={() => goTo(activeIndex - 1)}
              >
                ‹
              </button>
              <button
                type="button"
                className="slider-arrow next"
                id="slider-next"
                aria-label="Next slide"
                onClick={() => goTo(activeIndex + 1)}
              >
                ›
              </button>
              <div className="slider-dots" id="slider-dots" role="tablist" aria-label="Choose slide">
                {slides.map((it, i) => (
                  <button
                    key={it.id || i}
                    type="button"
                    className="slider-dot"
                    role="tab"
                    aria-label={`Slide ${i + 1}: ${it.title}`}
                    aria-selected={i === activeIndex}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="hero tab-panel tab-enter" data-tab="home" aria-labelledby="hero-title">
        <div className="hero-grid" />
        <div className="hero-top mono">
          <span>
            <i className="live-dot" /> GDG ON CAMPUS · RCPIT
          </span>
        </div>

        <div className="hero-stage">
          <div className="deck deck-left" aria-hidden="true">
            <div className="hero-card hc-back" style={{ '--a': '#5c94fc', '--b': '#fbd000' }}>
              <span>BUILD</span>
              <svg>
                <use href="#block" />
              </svg>
              <b>BUILDER</b>
            </div>
            <div className="hero-card hc-front" style={{ '--a': '#ff4b47', '--b': '#5c94fc' }}>
              <span>POWER</span>
              <svg>
                <use href="#mushroom" />
              </svg>
              <b>POWER UP</b>
              <small>GDG RCPIT</small>
            </div>
          </div>

          <div className="hero-copy">
            <div className="kicker">
              <span className="pixel-spark">✦</span> A COMMUNITY OF BUILDERS{' '}
              <span className="pixel-spark">✦</span>
            </div>
            <h1 id="hero-title">
              Level up.
              <br />
              <em>Together.</em>
            </h1>
            <p>
              Code. Create. Collaborate. Welcome to the next level of campus tech at GDG on Campus,
              RCPIT Shirpur.
            </p>
            <a className="primary" href="#team" onClick={handleTeamClick}>
              <span className="question-mini">?</span> Meet the players <span>↘</span>
            </a>
            <div className="hero-hint mono">NO CHEAT CODES. JUST CURIOSITY.</div>
          </div>

          <div className="deck deck-right" aria-hidden="true">
            <div className="hero-card hc-back" style={{ '--a': '#fbd000', '--b': '#ff6b2b' }}>
              <span>GROW</span>
              <svg>
                <use href="#flower" />
              </svg>
              <b>CREATOR</b>
            </div>
            <div className="hero-card hc-front" style={{ '--a': '#43b047', '--b': '#fbd000' }}>
              <span>TEAM</span>
              <svg>
                <use href="#star" />
              </svg>
              <b>SUPER STAR</b>
              <small>GDG RCPIT</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom mono">
          <span>
            <span className="small-coin" /> COLLECT SKILLS, NOT JUST POINTS.
          </span>
          <a href="#about" onClick={handleAboutClick}>
            EXPLORE ABOUT →
          </a>
        </div>
      </section>

      <div className="ticker tab-panel" data-tab="home" aria-hidden="true">
        <span>
          ✦ &nbsp; LEARN &nbsp; · &nbsp; BUILD &nbsp; · &nbsp; SHARE &nbsp; · &nbsp; LEVEL UP
          &nbsp; ✦ &nbsp; LEARN &nbsp; · &nbsp; BUILD &nbsp; · &nbsp; SHARE &nbsp; · &nbsp; LEVEL
          UP &nbsp;
        </span>
      </div>

      <dialog
        ref={dialogRef}
        className="gdg-dialog"
        aria-labelledby="slide-preview-title"
        onClose={handleDialogClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="close-dialog"
          aria-label="Close preview"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        {selectedSlide && (
          <div style={{ '--accent': selectedSlide.type === 'reel' ? '#ff4b47' : '#fbd000' }}>
            <div className="media-modal-box">
              {hasPlayableVideo(selectedSlide) && selectedSlide.src ? (
                <video
                  src={selectedSlide.src}
                  poster={selectedSlide.poster}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img src={selectedSlide.poster || selectedSlide.src} alt={selectedSlide.title} />
              )}
            </div>
            <div className="profile-label mono">
              {selectedSlide.type.toUpperCase()} · {selectedSlide.category.toUpperCase()} ·{' '}
              {selectedSlide.event.toUpperCase()}
            </div>
            <h2 className="profile-title" id="slide-preview-title">
              {selectedSlide.title}
            </h2>
            <div className="mono">
              LOCATION: {selectedSlide.location} &nbsp;·&nbsp; DATE: {selectedSlide.date}
            </div>
            <p className="profile-bio">{selectedSlide.info}</p>
          </div>
        )}
      </dialog>
    </>
  );
}

export default Home;
