// Issue #2: regression tests for the duration boundary (AC2, AC6).
import { describe, it, expect } from 'vitest';
import { validate } from '../src/lib/validate';
import { checkAvailability } from '../src/lib/availability';
import { BOOKINGS, bookingsSnapshot } from '../src/data';

const NOW = new Date('2026-11-26T00:00').getTime();
const START = '2026-12-10T12:00';
const v = (duration: string) => validate({ start: START, duration, blocked: false }, NOW);

describe('duration boundary (Issue #2)', () => {
  it('0 minutes -> INVALID_DURATION with range message', () => {
    const r = v('0');
    expect(r.ok).toBe(false);
    expect(r.code).toBe('INVALID_DURATION');
    expect(r.message).toBe('Duration must be greater than 0 and at most 120 minutes.');
  });

  it('120 minutes -> accepted', () => {
    const r = v('120');
    expect(r.ok).toBe(true);
    expect(r.code).toBe('OK');
  });

  it('121 minutes -> INVALID_DURATION with clear limit message', () => {
    const r = v('121');
    expect(r.ok).toBe(false);
    expect(r.code).toBe('INVALID_DURATION');
    expect(r.message).toBe('Duration of 121 minutes is too long. The maximum is 120 minutes; please enter 120 or less.');
  });

  it('bookings unchanged after 121 and 120 minute requests', () => {
    const before = bookingsSnapshot();
    const r = v('121');
    expect(r.ok).toBe(false);
    const s = new Date(START).getTime();
    checkAvailability(s, s + 120 * 60_000, BOOKINGS, false);
    expect(bookingsSnapshot()).toBe(before);
  });

  it('120.5 minutes -> INVALID_DURATION with "too long" message', () => {
    const r = v('120.5');
    expect(r.ok).toBe(false);
    expect(r.code).toBe('INVALID_DURATION');
    expect(r.message).toBe('Duration of 120.5 minutes is too long. The maximum is 120 minutes; please enter 120 or less.');
  });

  it('-5 minutes -> INVALID_DURATION with range message', () => {
    const r = v('-5');
    expect(r.ok).toBe(false);
    expect(r.code).toBe('INVALID_DURATION');
    expect(r.message).toBe('Duration must be greater than 0 and at most 120 minutes.');
  });
});
