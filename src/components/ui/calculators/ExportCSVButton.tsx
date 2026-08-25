import React from 'react';
import { Download } from 'lucide-react';

interface ExportCSVButtonProps {
  data: any[];
  filename: string;
}

export const ExportCSVButton: React.FC<ExportCSVButtonProps> = ({ data, filename }) => {
  const handleExport = () => {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvRows = [];
    csvRows.push(headers.join(','));

    for (const row of data) {
      const values = headers.map(header => {
        const val = row[header];
        return typeof val === 'string' ? `"${val}"` : val;
      });
      csvRows.push(values.join(','));
    }

    const csvData = csvRows.join('\n');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-surface-700 bg-white border border-surface-200 rounded hover:bg-surface-50 transition-colors focus:ring-2 focus:ring-primary-500"
    >
      <Download className="w-4 h-4" /> Export CSV
    </button>
  );
};
