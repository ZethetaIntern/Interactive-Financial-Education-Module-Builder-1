import { describe, it, expect } from 'vitest';
import { formatIndianCurrency, formatIndianCurrencyWithDecimals } from './formatters';

describe('formatIndianCurrency', () => {
  it('formats thousands correctly', () => {
    expect(formatIndianCurrency(10000)).toContain('10,000');
  });

  it('formats lakhs correctly', () => {
    expect(formatIndianCurrency(100000)).toContain('1,00,000');
    expect(formatIndianCurrency(500000)).toContain('5,00,000');
    expect(formatIndianCurrency(2500000)).toContain('25,00,000');
  });

  it('formats crores correctly', () => {
    expect(formatIndianCurrency(10000000)).toContain('1,00,00,000');
  });

  it('handles zero', () => {
    expect(formatIndianCurrency(0)).toContain('0');
  });

  it('handles negative values', () => {
    expect(formatIndianCurrency(-500000)).toContain('-₹5,00,000');
  });

  it('handles large numbers', () => {
    expect(formatIndianCurrency(100000000)).toContain('10,00,00,000');
  });
});

describe('formatIndianCurrencyWithDecimals', () => {
  it('formats decimals correctly', () => {
    expect(formatIndianCurrencyWithDecimals(4336.13, 2)).toContain('4,336.13');
  });
});
