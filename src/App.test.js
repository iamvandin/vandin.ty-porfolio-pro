import { act, fireEvent, render, screen } from '@testing-library/react';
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

test('about content reveals when the section enters the viewport', () => {
  const originalObserver = window.IntersectionObserver;
  let onIntersection;
  const observe = jest.fn();
  const disconnect = jest.fn();
  let unmount;

  window.IntersectionObserver = jest.fn((callback) => {
    onIntersection = callback;
    return { observe, disconnect };
  });

  try {
    ({ unmount } = render(<App />));
    const aboutSection = document.getElementById('about');

    expect(aboutSection).not.toHaveClass('is-visible');
    expect(observe).toHaveBeenCalledWith(aboutSection);

    act(() => onIntersection([{ isIntersecting: true }]));
    expect(aboutSection).toHaveClass('is-visible');

    act(() => onIntersection([{ isIntersecting: false }]));
    expect(aboutSection).not.toHaveClass('is-visible');

    act(() => onIntersection([{ isIntersecting: true }]));
    expect(aboutSection).toHaveClass('is-visible');
  } finally {
    unmount?.();
    window.IntersectionObserver = originalObserver;
  }

  expect(disconnect).toHaveBeenCalled();
});
