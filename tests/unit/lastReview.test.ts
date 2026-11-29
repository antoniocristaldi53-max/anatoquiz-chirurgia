import { describe, expect, it } from 'vitest';
import { lastReviewLabel } from '../../src/lib/stats';

describe('lastReviewLabel', () => {
  const now = new Date(2026, 10, 29, 20, 0);
  it('oggi, ieri, data', () => {
    expect(lastReviewLabel(new Date(2026, 10, 29, 14, 32).getTime(), now)).toBe('oggi alle 14:32');
    expect(lastReviewLabel(new Date(2026, 10, 28, 9, 5).getTime(), now)).toBe('ieri alle 9:05');
    expect(lastReviewLabel(new Date(2026, 10, 12, 18, 0).getTime(), now)).toBe('12 nov alle 18:00');
    expect(lastReviewLabel(new Date(2025, 11, 3, 8, 0).getTime(), now)).toBe('3 dic 2025 alle 8:00');
  });
});
