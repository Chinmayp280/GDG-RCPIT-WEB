import React, { useEffect, useMemo, useState } from 'react';
import {
  EVENT_CATEGORIES,
  UPCOMING_EVENTS,
  formatCountdown,
  getStatusMeta,
  isRegistrationAvailable,
} from '../data/upcomingEventsData';
import { marioSfx } from '../utils/marioAudio';
import { EventCarousel } from './events/EventCarousel';
import { EventDetailsModal } from './events/EventDetailsModal';
import { GameHud } from './tenure/GameHud';
import {
  PixelCloud,
  PixelCoin,
  PixelMushroom,
  PixelQuestionBlock,
  PixelStar,
} from './tenure/PixelArt';
import './HomeAbout.css';
import './tenure/Tenures.css';
import './events/UpcomingEvents.css';

function UpcomingEvents({ events = UPCOMING_EVENTS }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEvent, setActiveEvent] = useState(null);
  const [modalMode, setModalMode] = useState('details');
  const [coins, setCoins] = useState(5);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const hasTimedEvent = useMemo(
    () => events.some((ev) => Boolean(ev.eventDate)),
    [events]
  );

  // Tick countdown every second only if at least one event defines an eventDate
  useEffect(() => {
    if (!hasTimedEvent) return undefined;
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasTimedEvent]);

  const hasSampleEvents = useMemo(
    () => events.some((ev) => ev.isSample),
    [events]
  );

  const openEventsCount = useMemo(
    () => events.filter((ev) => isRegistrationAvailable(ev.status)).length,
    [events]
  );

  const featuredEvent = useMemo(
    () => events.find((ev) => ev.featured) || null,
    [events]
  );

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        event.title.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        event.shortDescription.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query)
      );
    });
  }, [events, selectedCategory, searchQuery]);

  const handleOpenDetails = (event) => {
    marioSfx.warpPipe(sfxEnabled);
    setCoins((prev) => prev + 1);
    setModalMode('details');
    setActiveEvent(event);
  };

  const handleOpenRegister = (event) => {
    if (!isRegistrationAvailable(event.status)) return;
    marioSfx.coin(sfxEnabled);
    setCoins((prev) => prev + 1);
    setModalMode('register');
    setActiveEvent(event);
  };

  const handleCloseModal = () => {
    marioSfx.backOut(sfxEnabled);
    setActiveEvent(null);
  };

  const handleRegistered = () => {
    marioSfx.powerUp(sfxEnabled);
    setCoins((prev) => prev + 2);
  };

  const handleCategoryClick = (category) => {
    marioSfx.coin(sfxEnabled);
    setSelectedCategory(category);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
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

  const featuredCountdown = featuredEvent
    ? formatCountdown(featuredEvent.eventDate, nowMs)
    : null;
  const featuredStatus = featuredEvent
    ? getStatusMeta(featuredEvent.status)
    : null;
  const featuredCanRegister = featuredEvent
    ? isRegistrationAvailable(featuredEvent.status)
    : false;

  return (
    <section
      id="upcoming"
      className="tenure-page events-world-page tab-panel tab-enter"
      data-tab="upcoming"
      aria-label="Upcoming Events"
    >
      <header className="tenure-hero">
        <div className="tenure-hero-inner">
          <div className="tenure-club-pill">
            <span>★ GOOGLE DEVELOPER GROUPS (GDG) • UPCOMING EVENTS ★</span>
          </div>
          <h1>EVENT WORLD</h1>
          <p>
            Discover Your Next Adventure! Explore upcoming workshops,
            hackathons, technical sessions, webinars, and community meetups at
            GDG on Campus RCPIT.
          </p>
        </div>
      </header>

      <section
        className="mario-world-section"
        aria-labelledby="events-world-heading"
      >
        {/* Decorative Pixel Scenery */}
        <div className="mario-scenery" aria-hidden="true">
          <PixelCloud width={118} className="scenery-cloud scenery-cloud--1" />
          <PixelCloud width={104} className="scenery-cloud scenery-cloud--2" />
          <PixelCloud width={92} className="scenery-cloud scenery-cloud--3" />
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
            statLabel="QUESTS"
            statValue={`${events.length} LISTED`}
            worldLabel="EVENT WORLD"
            coins={coins}
            extraStat={{
              label: 'OPEN',
              value: `${openEventsCount}/${events.length}`,
            }}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
            onHitQuestionBlock={handleHitQuestionBlock}
          />

          <header className="world-header">
            <div className="world-banner-badge">
              <PixelMushroom size={18} />
              <span>EXPLORE EVENTS • PICK YOUR NEXT LEVEL</span>
            </div>
            <h2 id="events-world-heading" className="world-title">
              DISCOVER YOUR NEXT ADVENTURE
            </h2>
            <p className="world-subtitle">
              Scroll sideways through our upcoming event levels, filter by
              category, inspect full details, and register for open sessions.
            </p>
          </header>

          {hasSampleEvents && (
            <div className="events-sample-notice" role="note">
              <PixelQuestionBlock size={22} />
              <span>
                <strong>Sample Event Data:</strong> The cards below are
                placeholder examples demonstrating categories and registration
                states until confirmed GDG on Campus RCPIT schedules are added.
              </span>
            </div>
          )}

          {/* Featured Event Spotlight */}
          {featuredEvent &&
            selectedCategory === 'All' &&
            !searchQuery.trim() && (
              <section
                className="events-featured-banner"
                style={{ '--card-accent': featuredEvent.accentColor }}
                aria-label="Featured Adventure"
              >
                <div className="events-featured-top">
                  <span className="events-featured-label">
                    <PixelStar size={16} />
                    <span>FEATURED ADVENTURE</span>
                  </span>
                  <span
                    className={`event-status-badge ${featuredStatus.className}`}
                  >
                    {featuredStatus.badge}
                  </span>
                </div>

                <div className="events-featured-body">
                  <div className="events-featured-media">
                    <img
                      src={featuredEvent.banner}
                      alt={`${featuredEvent.title} featured banner`}
                    />
                  </div>

                  <div className="events-featured-copy">
                    <div className="events-featured-chips">
                      <span className="event-mode-tag">
                        {featuredEvent.category}
                      </span>
                      <span className="event-mode-tag">
                        {featuredEvent.mode}
                      </span>
                      {featuredEvent.isSample && (
                        <span className="event-sample-chip">SAMPLE</span>
                      )}
                      {featuredCountdown && (
                        <span className="event-countdown-chip">
                          ⏱ {featuredCountdown.label}
                        </span>
                      )}
                    </div>

                    <h3>{featuredEvent.title}</h3>
                    <p>{featuredEvent.shortDescription}</p>

                    <div className="events-featured-meta">
                      <span>📅 {featuredEvent.dateLabel}</span>
                      <span>⏰ {featuredEvent.timeLabel}</span>
                      <span>📍 {featuredEvent.venue}</span>
                    </div>

                    <div className="events-featured-actions">
                      <button
                        type="button"
                        className="event-details-btn"
                        onClick={() => handleOpenDetails(featuredEvent)}
                      >
                        VIEW DETAILS
                      </button>
                      <button
                        type="button"
                        className={`event-register-btn ${
                          featuredCanRegister ? '' : 'is-disabled'
                        }`}
                        disabled={!featuredCanRegister}
                        onClick={() => handleOpenRegister(featuredEvent)}
                      >
                        {featuredCanRegister
                          ? 'REGISTER NOW ▶'
                          : featuredEvent.status === 'Full'
                            ? 'EVENT FULL'
                            : 'CLOSED'}
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

          {/* Search & Category Filter Toolbar */}
          <div
            className="events-toolbar"
            role="region"
            aria-label="Filter and search events"
          >
            <div className="events-search-row">
              <label htmlFor="events-search-input" className="events-sr-only">
                Search events by name
              </label>
              <input
                id="events-search-input"
                type="search"
                className="events-search-input"
                placeholder="Search events by name, category, or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {(searchQuery || selectedCategory !== 'All') && (
                <button
                  type="button"
                  className="events-reset-btn"
                  onClick={handleResetFilters}
                >
                  RESET
                </button>
              )}
            </div>

            <div
              className="events-filter-chips"
              role="group"
              aria-label="Event categories"
            >
              {EVENT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`events-chip-btn ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleCategoryClick(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Carousel or Empty State */}
          {filteredEvents.length > 0 ? (
            <EventCarousel
              events={filteredEvents}
              nowMs={nowMs}
              onViewDetails={handleOpenDetails}
              onRegister={handleOpenRegister}
            />
          ) : (
            <div className="events-empty-state" role="status">
              <PixelQuestionBlock size={40} />
              <h3>
                {events.length === 0
                  ? 'NO UPCOMING EVENTS YET'
                  : 'NO MATCHING EVENTS FOUND'}
              </h3>
              <p>
                {events.length === 0
                  ? 'New adventures are being planned! Check back soon for confirmed GDG on Campus RCPIT events.'
                  : 'Try another category or clear your search term to explore all listed events.'}
              </p>
              {events.length > 0 && (
                <button
                  type="button"
                  className="event-register-btn"
                  onClick={handleResetFilters}
                >
                  SHOW ALL EVENTS
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mario-ground-strip" aria-hidden="true" />
      </section>

      <EventDetailsModal
        event={activeEvent}
        mode={modalMode}
        nowMs={nowMs}
        onSwitchMode={setModalMode}
        onClose={handleCloseModal}
        onRegistered={handleRegistered}
      />
    </section>
  );
}

export default UpcomingEvents;
