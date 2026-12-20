import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EventCard } from './EventCard';

export function EventCarousel({
  events,
  nowMs,
  onViewDetails,
  onRegister,
}) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 1);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollLeft = 0;
    }
    const rafId = window.requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [events.length, updateScrollState]);

  const handleScrollBy = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  // Allow mouse-wheel vertical scroll over the carousel to move horizontally
  // only when the track actually has room left to scroll in that direction.
  const handleWheel = (e) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const movingRight = e.deltaY > 0;
    const atStart = el.scrollLeft <= 1;
    const atEnd = el.scrollLeft >= maxScroll - 1;

    if ((movingRight && !atEnd) || (!movingRight && !atStart)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  };

  const progressWidth = Math.max(18, Math.round(scrollProgress * 100));

  return (
    <div className="events-carousel-wrap">
      <div className="events-carousel-controls">
        <span className="events-scroll-hint">
          {canNext || canPrev
            ? '◀ SWIPE OR SCROLL FOR MORE EVENTS ▶'
            : `SHOWING ${events.length} ${
                events.length === 1 ? 'EVENT' : 'EVENTS'
              }`}
        </span>

        <div className="events-arrow-group">
          <button
            type="button"
            className="events-arrow-btn"
            onClick={() => handleScrollBy(-1)}
            disabled={!canPrev}
            aria-label="Scroll events left"
          >
            ◀
          </button>
          <button
            type="button"
            className="events-arrow-btn"
            onClick={() => handleScrollBy(1)}
            disabled={!canNext}
            aria-label="Scroll events right"
          >
            ▶
          </button>
        </div>
      </div>

      <div className="events-track-shell">
        {canPrev && (
          <div className="events-edge-fade events-edge-fade--left" aria-hidden="true" />
        )}
        {canNext && (
          <div className="events-edge-fade events-edge-fade--right" aria-hidden="true" />
        )}

        <div
          ref={trackRef}
          className="events-carousel-track"
          role="region"
          aria-label="Horizontally scrollable upcoming events"
          onScroll={updateScrollState}
          onWheel={handleWheel}
        >
          {events.map((event) => (
            <div key={event.id} className="events-carousel-slide">
              <EventCard
                event={event}
                nowMs={nowMs}
                onViewDetails={onViewDetails}
                onRegister={onRegister}
              />
            </div>
          ))}
        </div>
      </div>

      {(canPrev || canNext) && (
        <div className="events-progress-bar" aria-hidden="true">
          <div
            className="events-progress-fill"
            style={{ width: `${progressWidth}%` }}
          />
        </div>
      )}
    </div>
  );
}
