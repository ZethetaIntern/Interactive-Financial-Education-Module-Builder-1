import React, { useMemo } from 'react';
import { TrendingUp } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { calculateSIP } from '../../../services/calculators/sip';
import { formatIndianCurrency } from '../../../services/calculators/formatters';
import { CalculatorInput } from '../../../components/ui/calculators/CalculatorInput';
import { ExportCSVButton } from '../../../components/ui/calculators/ExportCSVButton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface SIPSettings {
  monthlyInvestment: number;
  annualReturn: number;
  durationYears: number;
}

const SIPEditor = ({ content, onChange }: { content: unknown; onChange: (c: unknown) => void }) => {
  const data = content as SIPSettings;
  
  const result = useMemo(() => calculateSIP(data.monthlyInvestment, data.annualReturn, data.durationYears), [data.monthlyInvestment, data.annualReturn, data.durationYears]);
  
  return (
    <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <h3 className="text-lg font-bold text-surface-900 mb-6">SIP Calculator</h3>
          <CalculatorInput
            label="Monthly Investment"
            value={data.monthlyInvestment}
            min={500}
            max={1000000}
            step={500}
            onChange={(val) => onChange({ ...data, monthlyInvestment: val })}
            formatValue={formatIndianCurrency}
          />
          <CalculatorInput
            label="Expected Return Rate (p.a)"
            value={data.annualReturn}
            min={1}
            max={30}
            step={0.5}
            onChange={(val) => onChange({ ...data, annualReturn: val })}
            suffix="%"
          />
          <CalculatorInput
            label="Time Period"
            value={data.durationYears}
            min={1}
            max={40}
            step={1}
            onChange={(val) => onChange({ ...data, durationYears: val })}
            suffix="Years"
          />

          <div className="mt-8 space-y-4">
            <div className="bg-surface-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-surface-500 mb-1">Invested Amount</div>
              <div className="text-lg font-semibold text-surface-900">{formatIndianCurrency(Math.round(result.totalInvested))}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-green-700 mb-1">Est. Returns</div>
              <div className="text-lg font-semibold text-green-800">{formatIndianCurrency(Math.round(result.wealthGained))}</div>
            </div>
            <div className="bg-primary-50 p-4 rounded-lg border border-primary-100 shadow-sm">
              <div className="text-sm font-medium text-primary-700 mb-1">Total Value</div>
              <motion.div 
                key={result.futureValue}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-primary-800"
              >
                {formatIndianCurrency(Math.round(result.futureValue))}
              </motion.div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col">
          <div className="h-80 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.yearByYear} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="year" tickFormatter={(val) => `Yr ${val}`} stroke="#94a3b8" />
                <YAxis tickFormatter={(val) => `₹${(val/100000).toFixed(1)}L`} stroke="#94a3b8" />
                <RechartsTooltip formatter={(value: number) => formatIndianCurrency(Math.round(value))} labelFormatter={(label) => `Year ${label}`} />
                <Legend />
                <Bar dataKey="totalInvested" name="Invested Amount" stackId="a" fill="#94a3b8" radius={[0, 0, 4, 4]} />
                <Bar dataKey="wealthGained" name="Wealth Gained" stackId="a" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 border border-surface-200 rounded-lg overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-surface-200 bg-surface-50">
              <h4 className="font-semibold text-surface-800 text-sm">Year-by-Year Growth</h4>
              <ExportCSVButton data={result.yearByYear.map(r => ({
                Year: r.year,
                'Invested Amount': Math.round(r.totalInvested),
                'Wealth Gained': Math.round(r.wealthGained),
                'Total Value': Math.round(r.futureValue)
              }))} filename="sip_growth" />
            </div>
            <div className="overflow-y-auto max-h-64">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-surface-500 uppercase bg-white sticky top-0 shadow-sm">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3 text-right">Invested</th>
                    <th className="px-4 py-3 text-right">Returns</th>
                    <th className="px-4 py-3 text-right">Total Value</th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearByYear.map((row) => (
                    <tr key={row.year} className="border-b border-surface-100 hover:bg-surface-50">
                      <td className="px-4 py-3 font-medium text-surface-900">{row.year}</td>
                      <td className="px-4 py-3 text-right text-surface-600">{formatIndianCurrency(Math.round(row.totalInvested))}</td>
                      <td className="px-4 py-3 text-right text-green-600">{formatIndianCurrency(Math.round(row.wealthGained))}</td>
                      <td className="px-4 py-3 text-right font-medium text-primary-700">{formatIndianCurrency(Math.round(row.futureValue))}</td>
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

const SIPSettings = () => (
  <div className="text-sm text-surface-500 p-4 border border-surface-200 rounded-lg bg-surface-50">
    Configure the SIP defaults directly on the canvas block.
  </div>
);

export const sipBlock: BlockDefinition = {
  type: 'calculator-sip',
  label: 'SIP Calculator',
  description: 'Calculate returns on Systematic Investment Plans.',
  keywords: ['mutual fund', 'investment', 'returns', 'monthly', 'sip'],
  defaultContent: { monthlyInvestment: 10000, annualReturn: 12, durationYears: 10 },
  icon: TrendingUp,
  editor: SIPEditor,
  renderer: SIPEditor,
  settings: SIPSettings,
};
