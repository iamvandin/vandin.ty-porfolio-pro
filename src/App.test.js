import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio sections and contact navigation', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /I’m Ty Vandin/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Experiences' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Contact Me' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '#contact');
});

test('project gallery controls update the featured image', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Next image for Server Rack & Cat6 Cabling' }));

  expect(screen.getByRole('img', { name: 'Motherboard components and network circuitry' })).toBeInTheDocument();
  expect(screen.getByText('2 / 3')).toBeInTheDocument();
});

test('mobile navigation can be opened and closed', () => {
  render(<App />);

  const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
  fireEvent.click(menuButton);
  expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(screen.getByRole('button', { name: 'Close navigation menu' }));
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});
