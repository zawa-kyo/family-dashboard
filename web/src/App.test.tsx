// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('./config', () => ({
  loadConfig: async () => ({ timeZone: 'Asia/Tokyo', locale: 'ja-JP' }),
}));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it('uses the system clock by default', async () => {
  vi.setSystemTime(new Date('2026-12-22T14:59:59Z'));
  render(<App />);

  await act(async () => {});

  expect(screen.getByText('2026年12月22日（火）')).toBeTruthy();
  expect(screen.getByText('23:59:59')).toBeTruthy();
});

it('updates date and time using the injected clock, including after a delay', async () => {
  let currentTime = new Date('2026-12-22T14:59:59Z');
  const now = () => currentTime;
  const { unmount } = render(<App now={now} />);

  await act(async () => {});

  expect(screen.getByText('2026年12月22日（火）')).toBeTruthy();
  expect(screen.getByText('23:59:59')).toBeTruthy();

  currentTime = new Date('2026-12-22T15:00:00Z');
  act(() => {
    vi.advanceTimersByTime(1000);
  });

  expect(screen.getByText('2026年12月23日（水）')).toBeTruthy();
  expect(screen.getByText('00:00:00')).toBeTruthy();

  currentTime = new Date('2026-12-22T15:05:01Z');
  act(() => {
    vi.advanceTimersByTime(1000);
  });

  expect(screen.getByText('00:05:01')).toBeTruthy();

  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
