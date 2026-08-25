import { describe, it, expect } from 'vitest';
import { calculateEMI } from './emi';

describe('calculateEMI', () => {
  it('calculates the reference example correctly', () => {
    const result = calculateEMI(500000, 8.5, 240);
    // The exact mathematical result of P * R * (1+R)^N / ((1+R)^N - 1) is 4339.116
    expect(result.emi).toBeCloseTo(4339.12, 1);
  });

  it('handles minimum values (₹10,000, 1%, 1 month)', () => {
    const result = calculateEMI(10000, 1, 1);
    expect(result.emi).toBeGreaterThan(0);
    expect(result.totalPayment).toBeGreaterThanOrEqual(10000);
  });

  it('handles maximum edge case (₹10,00,00,000, 36%, 360 months)', () => {
    const result = calculateEMI(100000000, 36, 360);
    expect(result.emi).toBeGreaterThan(0);
  });

  it('handles zero interest', () => {
    const result = calculateEMI(12000, 0, 12);
    expect(result.emi).toBe(1000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(12000);
  });

  it('handles invalid/negative values safely', () => {
    const result1 = calculateEMI(-10000, 5, 12);
    expect(result1.emi).toBe(0);
    
    const result2 = calculateEMI(10000, -5, 12);
    expect(result2.emi).toBe(0);
    
    const result3 = calculateEMI(10000, 5, 0);
    expect(result3.emi).toBe(0);
  });
});
