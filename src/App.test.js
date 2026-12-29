import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
});

test('renders the team and events sections from navigation', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'The team' }));
  expect(
    screen.getByRole('heading', { name: 'Legendary organizers' })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'View Technical lead and 8 sub-members' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'Events' }));
  expect(screen.getByRole('heading', { name: 'New quests.' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Code & Coffee' })).toBeInTheDocument();
});
