import React, { useMemo } from 'react';
import { LineChart as LineChartIcon } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { calculateCompoundInterest, type CompoundingFrequency } from '../../../services/calculators/compoundInterest';
import { formatIndianCurrency } from '../../../services/calculators/formatters';
import { CalculatorInput } from '../../../components/ui/calculators/CalculatorInput';
import { ExportCSVButton } from '../../../components/ui/calculators/ExportCSVButton';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface CompoundSettings {
  principal: number;
  rate: number;
  years: number;
  frequency: CompoundingFrequency;
}

const CompoundEditor = ({ content, onChange }: { content: unknown; onChange: (c: unknown) => void }) => {
  const data = content as CompoundSettings;
  
  const result = useMemo(() => calculateCompoundInterest(data.principal, data.rate, data.years, data.frequency), [data.principal, data.rate, data.years, data.frequency]);
  
  return (
    <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <h3 className="text-lg font-bold text-surface-900">Compound Interest</h3>
          <CalculatorInput
            label="Principal Amount"
            value={data.principal}
            min={10000}
            max={100000000}
            step={10000}
            onChange={(val) => onChange({ ...data, principal: val })}
            formatValue={formatIndianCurrency}
          />
          <CalculatorInput
            label="Annual Interest Rate"
            value={data.rate}
            min={1}
            max={30}
            step={0.5}
            onChange={(val) => onChange({ ...data, rate: val })}
            suffix="%"
          />
          <CalculatorInput
            label="Time Period"
            value={data.years}
            min={1}
            max={50}
            step={1}
            onChange={(val) => onChange({ ...data, years: val })}
            suffix="Years"
          />
          <div>
            <label className="text-sm font-medium text-surface-700 block mb-2">Compounding Frequency</label>
            <select 
              value={data.frequency}
              onChange={(e) => onChange({ ...data, frequency: e.target.value as CompoundingFrequency })}
              className="w-full bg-surface-50 border border-surface-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="annually">Annually</option>
              <option value="half-yearly">Half-Yearly</option>
              <option value="quarterly">Quarterly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="pt-4 border-t border-surface-200">
            <div className="text-sm font-medium text-surface-500 mb-1">Total Amount</div>
            <motion.div 
              key={result.finalAmount}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-bold text-primary-700"
            >
              {formatIndianCurrency(Math.round(result.finalAmount))}
            </motion.div>
            <div className="text-sm text-surface-500 mt-2">
              Interest Earned: <span className="font-semibold text-green-600">{formatIndianCurrency(Math.round(result.interestEarned))}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col">
          <div className="h-72 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.yearByYear} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="year" tickFormatter={(val) => `Yr ${val}`} stroke="#94a3b8" />
                <YAxis tickFormatter={(val) => `₹${(val/100000).toFixed(1)}L`} stroke="#94a3b8" />
                <RechartsTooltip formatter={(value: number) => formatIndianCurrency(Math.round(value))} labelFormatter={(label) => `Year ${label}`} />
                <Legend />
                <Line type="monotone" dataKey="balance" name="Total Balance" stroke="#14b8a6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 border border-surface-200 rounded-lg overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-3 border-b border-surface-200 bg-surface-50">
              <h4 className="font-semibold text-surface-800 text-sm">Growth Table</h4>
              <ExportCSVButton data={result.yearByYear.map(r => ({
                Year: r.year,
                'Interest Earned': Math.round(r.interest),
                'Total Balance': Math.round(r.balance)
              }))} filename="compound_growth" />
            </div>
            <div className="overflow-y-auto max-h-48">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-surface-500 uppercase bg-white sticky top-0 shadow-sm">
                  <tr>
                    <th className="px-4 py-2">Year</th>
                    <th className="px-4 py-2 text-right">Interest Earned</th>
                    <th className="px-4 py-2 text-right">Total Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearByYear.map((row) => (
                    <tr key={row.year} className="border-b border-surface-100 hover:bg-surface-50">
                      <td className="px-4 py-2 font-medium text-surface-900">{row.year}</td>
                      <td className="px-4 py-2 text-right text-green-600">{formatIndianCurrency(Math.round(row.interest))}</td>
                      <td className="px-4 py-2 text-right font-medium text-primary-700">{formatIndianCurrency(Math.round(row.balance))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CompoundSettings = () => (
  <div className="text-sm text-surface-500 p-4 border border-surface-200 rounded-lg bg-surface-50">
    Configure the Compound Interest defaults directly on the canvas block.
  </div>
);

export const compoundInterestBlock: BlockDefinition = {
  type: 'calculator-compound',
  label: 'Compound Interest',
  description: 'Calculate compounding returns over time.',
  keywords: ['compound', 'interest', 'growth', 'fd', 'fixed deposit'],
  defaultContent: { principal: 100000, rate: 7, years: 10, frequency: 'annually' },
  icon: LineChartIcon,
  editor: CompoundEditor,
  renderer: CompoundEditor,
  settings: CompoundSettings,
};
