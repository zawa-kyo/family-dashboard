// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('./config', () => ({ loadConfig: async () => ({ timeZone: 'Asia/Tokyo', locale: 'ja-JP' }) }));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-22T14:59:59Z'));
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

it('updates date and time across midnight and reads the current clock after a delay', async () => {
  render(<App />);
  await act(async () => {});
  expect(screen.getByText('2026年12月22日（火）')).toBeTruthy();
  expect(screen.getByText('23:59:59')).toBeTruthy();
  act(() => { vi.advanceTimersByTime(1000); });
  expect(screen.getByText('2026年12月23日（水）')).toBeTruthy();
  expect(screen.getByText('00:00:00')).toBeTruthy();
  vi.setSystemTime(new Date('2026-12-22T15:05:00Z'));
  act(() => { vi.advanceTimersByTime(1000); });
  expect(screen.getByText('00:05:01')).toBeTruthy();
});
