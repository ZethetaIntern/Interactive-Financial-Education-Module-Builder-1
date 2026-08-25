import { describe, it, expect } from 'vitest';
import { calculateSIP } from './sip';

describe('calculateSIP', () => {
  it('calculates future value correctly', () => {
    // ₹10,000 per month, 12% annual return, 10 years
    const result = calculateSIP(10000, 12, 10);
    // Rough expected FV ~ 23,23,391
    expect(result.totalInvested).toBe(1200000);
    expect(result.futureValue).toBeGreaterThan(2300000);
    expect(result.yearByYear.length).toBe(10);
  });

  it('handles minimum values (₹500, 1%, 1 year)', () => {
    const result = calculateSIP(500, 1, 1);
    expect(result.totalInvested).toBe(6000);
    expect(result.futureValue).toBeGreaterThan(6000);
  });

  it('handles zero interest', () => {
    const result = calculateSIP(1000, 0, 5);
    expect(result.totalInvested).toBe(60000);
    expect(result.futureValue).toBe(60000);
    expect(result.wealthGained).toBe(0);
  });

  it('handles invalid inputs', () => {
    const result = calculateSIP(-500, 10, 5);
    expect(result.futureValue).toBe(0);
  });
});
