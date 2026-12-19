import { describe, expect, it } from 'vitest';
import { addBusinessDays, addCalendarDays } from '../src/date-utils';

describe('refund date calculations', () => {
  it('counts business days while skipping weekends', () => {
    expect(addBusinessDays(new Date('2026-12-18T12:00:00'), 1).toISOString().slice(0, 10)).toBe('2026-12-21');
  });
  it('keeps the initiation date for a zero-day period', () => {
    expect(addBusinessDays(new Date('2026-12-18T12:00:00'), 0).toISOString().slice(0, 10)).toBe('2026-12-18');
  });
  it('adds calendar days without skipping weekends', () => {
    expect(addCalendarDays(new Date('2026-12-18T12:00:00'), 2).toISOString().slice(0, 10)).toBe('2026-12-20');
  });
});
