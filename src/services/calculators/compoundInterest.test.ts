import { describe, it, expect } from 'vitest';
import { calculateCompoundInterest } from './compoundInterest';

describe('calculateCompoundInterest', () => {
  it('calculates annually correctly', () => {
    // 10000 at 5% for 10 years
    const result = calculateCompoundInterest(10000, 5, 10, 'annually');
    expect(result.finalAmount).toBeCloseTo(16288.95, 1);
    expect(result.yearByYear.length).toBe(10);
  });

  it('calculates monthly correctly', () => {
    const result = calculateCompoundInterest(10000, 5, 10, 'monthly');
    expect(result.finalAmount).toBeGreaterThan(16288.95);
  });

  it('handles invalid inputs', () => {
    const result = calculateCompoundInterest(0, 5, 10, 'annually');
    expect(result.finalAmount).toBe(0);
  });
});
