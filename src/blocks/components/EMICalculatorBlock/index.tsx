import React, { useMemo } from 'react';
import { Calculator } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { calculateEMI } from '../../../services/calculators/emi';
import { formatIndianCurrency } from '../../../services/calculators/formatters';
import { CalculatorInput } from '../../../components/ui/calculators/CalculatorInput';
import { ExportCSVButton } from '../../../components/ui/calculators/ExportCSVButton';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface EMISettings {
  principal: number;
  interest: number;
  tenure: number;
  isYears: boolean;
}

const EMIEditor = ({ content, onChange }: { content: unknown; onChange: (c: unknown) => void }) => {
  const data = content as EMISettings;
  const tenureMonths = data.isYears ? data.tenure * 12 : data.tenure;
  
  const result = useMemo(() => calculateEMI(data.principal, data.interest, tenureMonths), [data.principal, data.interest, tenureMonths]);
  
  const chartData = [
    { name: 'Principal', value: data.principal, color: '#14b8a6' },
    { name: 'Total Interest', value: result.totalInterest, color: '#f59e0b' },
  ];

  return (
    <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-bold text-surface-900 mb-6">EMI Calculator</h3>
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
            label="Interest Rate (p.a.)"
            value={data.interest}
            min={1}
            max={36}
            step={0.1}
            onChange={(val) => onChange({ ...data, interest: val })}
            suffix="%"
          />
          <div className="mb-4">
             <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-surface-700">Tenure</label>
                <div className="flex items-center gap-2">
                  <span className={`text-xs ${!data.isYears ? 'font-bold text-primary-600' : 'text-surface-500'}`}>Mo</span>
                  <button 
                    onClick={() => onChange({...data, isYears: !data.isYears, tenure: data.isYears ? data.tenure * 12 : Math.max(1, Math.floor(data.tenure / 12))})}
                    className={`w-8 h-4 rounded-full relative transition-colors ${data.isYears ? 'bg-primary-600' : 'bg-surface-300'}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${data.isYears ? 'left-4' : 'left-1'}`} />
                  </button>
                  <span className={`text-xs ${data.isYears ? 'font-bold text-primary-600' : 'text-surface-500'}`}>Yr</span>
                </div>
             </div>
             <CalculatorInput
              label=""
              value={data.tenure}
              min={1}
              max={data.isYears ? 30 : 360}
              step={1}
              onChange={(val) => onChange({ ...data, tenure: val })}
              suffix={data.isYears ? 'Years' : 'Months'}
            />
          </div>
        </div>

        <div className="bg-surface-50 rounded-xl p-6 flex flex-col items-center">
          <div className="text-center mb-6">
            <div className="text-sm font-medium text-surface-500 mb-1">Monthly EMI</div>
            <motion.div 
              key={result.emi}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-bold text-primary-700"
            >
              {formatIndianCurrency(Math.round(result.emi))}
            </motion.div>
          </div>
          
          <div className="w-full h-48 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip formatter={(value: number) => formatIndianCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-full space-y-3 text-sm">
            <div className="flex justify-between border-b border-surface-200 pb-2">
              <span className="text-surface-500">Principal</span>
              <span className="font-medium text-surface-900">{formatIndianCurrency(data.principal)}</span>
            </div>
            <div className="flex justify-between border-b border-surface-200 pb-2">
              <span className="text-surface-500">Total Interest</span>
              <span className="font-medium text-surface-900">{formatIndianCurrency(Math.round(result.totalInterest))}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-surface-700">Total Payment</span>
              <span className="text-surface-900">{formatIndianCurrency(Math.round(result.totalPayment))}</span>
            </div>
          </div>
        </div>
      </div>

      {result.amortizationSchedule.length > 0 && (
        <div className="border-t border-surface-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-bold text-surface-800">Amortization Schedule</h4>
            <ExportCSVButton data={result.amortizationSchedule.map(r => ({
              Month: r.month,
              'Opening Balance': Math.round(r.openingBalance),
              'EMI': Math.round(r.emi),
              'Principal': Math.round(r.principalComponent),
              'Interest': Math.round(r.interestComponent),
              'Closing Balance': Math.round(r.closingBalance)
            }))} filename="emi_schedule" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-surface-500 uppercase bg-surface-50">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Month</th>
                  <th className="px-4 py-3 text-right">Opening Balance</th>
                  <th className="px-4 py-3 text-right">Principal</th>
                  <th className="px-4 py-3 text-right">Interest</th>
                  <th className="px-4 py-3 text-right rounded-tr-lg">Closing Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.amortizationSchedule.slice(0, 12).map((row) => (
                  <tr key={row.month} className="border-b border-surface-100 hover:bg-surface-50">
                    <td className="px-4 py-3 font-medium text-surface-900">{row.month}</td>
                    <td className="px-4 py-3 text-right text-surface-600">{formatIndianCurrency(Math.round(row.openingBalance))}</td>
                    <td className="px-4 py-3 text-right text-green-600">{formatIndianCurrency(Math.round(row.principalComponent))}</td>
                    <td className="px-4 py-3 text-right text-orange-600">{formatIndianCurrency(Math.round(row.interestComponent))}</td>
                    <td className="px-4 py-3 text-right text-surface-600 font-medium">{formatIndianCurrency(Math.round(row.closingBalance))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {result.amortizationSchedule.length > 12 && (
              <div className="mt-4 text-center">
                <button className="text-sm font-medium text-primary-600 hover:text-primary-700">Show All {result.amortizationSchedule.length} Months</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const EMISettings = () => (
  <div className="text-sm text-surface-500 p-4 border border-surface-200 rounded-lg bg-surface-50">
    The EMI calculator allows live adjustments on the canvas. Use the block itself to set default values.
  </div>
);

export const emiBlock: BlockDefinition = {
  type: 'calculator-emi',
  label: 'EMI Calculator',
  description: 'Calculate Equated Monthly Installments.',
  keywords: ['loan', 'mortgage', 'interest', 'monthly', 'payment'],
  defaultContent: { principal: 500000, interest: 8.5, tenure: 20, isYears: true },
  icon: Calculator,
  editor: EMIEditor,
  renderer: EMIEditor,
  settings: EMISettings,
};
