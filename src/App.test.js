import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.location.hash = '#top';
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: true, // prefer reduced motion in tests for synchronous transitions
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
});

test('navigates independently to Team page and opens a domain level', () => {
  render(<App />);

  const teamLink = screen.getByRole('link', { name: 'Team' });
  fireEvent.click(teamLink);

  expect(
    screen.getByRole('heading', { name: /GDG TEAM & LEADERSHIP/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/MEET THE GDG TEAM/i)).toBeInTheDocument();
  expect(document.title).toBe('Team · GDG on Campus RCPIT');

  const techCard = screen.getByRole('button', {
    name: /Enter Technical level/i,
  });
  fireEvent.click(techCard);

  expect(screen.getByText(/THE CODE KINGDOM/i)).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /Back to domain heads world map/i })
  ).toBeInTheDocument();
});

test('navigates independently to Tenure Archive page with 4 chapters and timeline', () => {
  render(<App />);

  const tenureLink = screen.getByRole('link', { name: 'Tenure' });
  fireEvent.click(tenureLink);

  expect(
    screen.getByRole('heading', { name: /TENURE ARCHIVE & JOURNEY/i })
  ).toBeInTheDocument();
  expect(document.title).toBe('Tenure Archive · GDG on Campus RCPIT');
  expect(screen.getByText(/3 \/ 4 CHAPTERS UNLOCKED/i)).toBeInTheDocument();

  // Open Chapter 01 (2023–24) via timeline node
  const ch1Node = screen.getByRole('button', {
    name: /LEVEL 01, CHAPTER 01, 2023–24/i,
  });
  fireEvent.click(ch1Node);

  expect(
    screen.getByRole('heading', { name: /Organizers & Team Members/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Domain-Wise Team Structure/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Major Milestones & Achievements/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Events & Activities Conducted/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 4, name: /Photo Gallery/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/No 2023–24 Team Members Added Yet/i)
  ).toBeInTheDocument();

  // Open upcoming Chapter 04 (2026–27) via timeline node
  const ch4Node = screen.getByRole('button', {
    name: /LEVEL 04, CHAPTER 04, 2026–27, Coming Soon/i,
  });
  fireEvent.click(ch4Node);

  expect(
    screen.getByRole('heading', { name: /The Next Adventure/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/STAGE LOCKED — COMING SOON/i)
  ).toBeInTheDocument();
});

test('supports loading directly via #tenure and #team hashes', () => {
  window.location.hash = '#tenure';
  const { unmount } = render(<App />);
  expect(
    screen.getByRole('heading', { name: /TENURE ARCHIVE & JOURNEY/i })
  ).toBeInTheDocument();
  unmount();

  window.location.hash = '#team';
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /GDG TEAM & LEADERSHIP/i })
  ).toBeInTheDocument();
});

test('navigates to Upcoming Events, filters, searches, and inspects details', () => {
  render(<App />);

  const upcomingLink = screen.getByRole('link', { name: 'Upcoming Events' });
  fireEvent.click(upcomingLink);

  expect(screen.getByRole('heading', { name: 'EVENT WORLD' })).toBeInTheDocument();
  expect(document.title).toBe('Upcoming Events · GDG on Campus RCPIT');
  expect(screen.getByText(/Sample Event Data:/i)).toBeInTheDocument();

  // Category filter
  fireEvent.click(screen.getByRole('button', { name: 'Workshops' }));
  expect(screen.getByText('Sample Hands-On Workshop')).toBeInTheDocument();
  expect(screen.queryByText('Sample Online Webinar')).not.toBeInTheDocument();

  // Empty search state + reset
  const searchInput = screen.getByPlaceholderText(/Search events by name/i);
  fireEvent.change(searchInput, { target: { value: 'xyznonexistent' } });
  expect(screen.getByText(/NO MATCHING EVENTS FOUND/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /SHOW ALL EVENTS/i }));
  expect(screen.getByText('Sample Online Webinar')).toBeInTheDocument();

  // Closed event button is disabled
  expect(
    screen.getByRole('button', {
      name: /Registration unavailable for Sample Community Meetup/i,
    })
  ).toBeDisabled();

  // Open details modal for an open event and validate registration form
  fireEvent.click(
    screen.getByRole('button', {
      name: /View details for Sample Hands-On Workshop/i,
    })
  );
  expect(screen.getByText(/Event Objectives/i)).toBeInTheDocument();
  expect(screen.getByText(/What Participants Will Learn/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'REGISTER NOW' }));
  fireEvent.click(
    screen.getByRole('button', { name: /SUBMIT REGISTRATION/i })
  );
  expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
  expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();

  // Invalid email & phone format errors
  fireEvent.change(screen.getByLabelText(/Full Name/i), {
    target: { value: 'Test Student' },
  });
  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: 'not-an-email' },
  });
  fireEvent.change(screen.getByLabelText(/College Name/i), {
    target: { value: 'RCPIT Shirpur' },
  });
  fireEvent.change(screen.getByLabelText(/Contact Number/i), {
    target: { value: '12345' },
  });
  fireEvent.change(screen.getByLabelText(/Year of Study/i), {
    target: { value: 'Third Year (TE)' },
  });
  fireEvent.change(screen.getByLabelText(/Branch \/ Department/i), {
    target: { value: 'Computer Engineering' },
  });
  fireEvent.click(
    screen.getByRole('button', { name: /SUBMIT REGISTRATION/i })
  );
  expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();
  expect(screen.getByText(/Enter a valid contact number/i)).toBeInTheDocument();

  // Valid submission shows honest unconfigured sample message (no fake storage)
  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: 'student@rcpit.ac.in' },
  });
  fireEvent.change(screen.getByLabelText(/Contact Number/i), {
    target: { value: '9876543210' },
  });
  fireEvent.click(
    screen.getByRole('button', { name: /SUBMIT REGISTRATION/i })
  );

  return screen
    .findByText(/VALIDATION PASSED — NO LIVE SUBMISSION/i)
    .then((el) => {
      expect(el).toBeInTheDocument();
    });
});
