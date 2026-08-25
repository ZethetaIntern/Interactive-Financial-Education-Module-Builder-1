import React from 'react';

interface CalculatorInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  formatValue?: (val: number) => string;
  suffix?: string;
  disabled?: boolean;
}

export const CalculatorInput: React.FC<CalculatorInputProps> = ({
  label, value, min, max, step = 1, onChange, formatValue, suffix, disabled
}) => {
  const displayValue = formatValue ? formatValue(value) : value.toString();

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Basic extraction of numbers. In a real app we'd use a more robust masking approach
    const numStr = e.target.value.replace(/[^0-9.]/g, '');
    let val = parseFloat(numStr);
    if (!isNaN(val)) {
      onChange(val);
    } else {
      onChange(0);
    }
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <label className="text-sm font-medium text-surface-700">{label}</label>
        <div className="flex items-center bg-surface-50 border border-surface-200 rounded px-2 py-1 focus-within:ring-2 focus-within:ring-primary-500">
          <input
            type="text"
            value={displayValue}
            onChange={handleTextChange}
            disabled={disabled}
            className="w-24 text-right bg-transparent outline-none text-sm font-medium text-surface-900"
            aria-label={label}
          />
          {suffix && <span className="ml-1 text-sm text-surface-500">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        disabled={disabled}
        className="w-full h-1.5 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary-600 disabled:opacity-50"
      />
      <div className="flex justify-between mt-1 text-xs text-surface-400">
        <span>{formatValue ? formatValue(min) : min}{suffix ? ` ${suffix}` : ''}</span>
        <span>{formatValue ? formatValue(max) : max}{suffix ? ` ${suffix}` : ''}</span>
      </div>
    </div>
  );
};
