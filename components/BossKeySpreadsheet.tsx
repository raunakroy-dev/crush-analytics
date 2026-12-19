'use client';

import { Briefcase } from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

const ROWS = [
  ['Cloud Infrastructure Ops', '$142,400', '$148,920', '$151,010', '$158,400', '+4.9%'],
  ['Enterprise Licensing', '$88,200', '$91,500', '$94,100', '$96,000', '+2.0%'],
  ['B2B Pipeline Enablement', '$64,110', '$62,800', '$69,450', '$72,300', '+4.1%'],
  ['Compliance & Audit Fees', '$31,000', '$31,000', '$32,500', '$32,500', '0.0%'],
  ['Regional Logistics', '$119,840', '$124,110', '$121,900', '$128,450', '+5.4%'],
  ['Quarterly Synergy Reserve', '$45,000', '$45,000', '$47,200', '$50,000', '+5.9%'],
];

export function BossKeySpreadsheet() {
  const { setBossKeyActive } = useAgency();

  return (
    <div className="fixed inset-0 z-50 bg-white text-slate-800 font-sans flex flex-col">
      <div className="bg-emerald-800 text-white px-4 py-2 flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <Briefcase className="w-4 h-4" />
          <span className="font-semibold">Q4_Enterprise_Synergy_Forecast_FINAL_v4.xlsx</span>
          <span className="text-emerald-200 text-xs">Saved to OneDrive</span>
        </div>
        <button
          onClick={() => setBossKeyActive(false)}
          className="px-3 py-1 bg-emerald-700 hover:bg-emerald-600 rounded text-xs font-medium transition-colors"
        >
          Return to Classified Terminal (ESC)
        </button>
      </div>
      <div className="bg-slate-100 border-b border-slate-300 px-4 py-1.5 text-xs text-slate-600 flex gap-6">
        <span>File</span><span>Home</span><span>Insert</span><span>Formulas</span><span>Data</span><span>Review</span><span>View</span>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-slate-200 text-slate-700">
              <th className="border border-slate-300 p-2 text-left">Cost Center</th>
              <th className="border border-slate-300 p-2 text-right">Q1 Actual</th>
              <th className="border border-slate-300 p-2 text-right">Q2 Actual</th>
              <th className="border border-slate-300 p-2 text-right">Q3 Actual</th>
              <th className="border border-slate-300 p-2 text-right">Q4 Forecast</th>
              <th className="border border-slate-300 p-2 text-right">YoY Variance</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row[0]} className="hover:bg-slate-50">
                {row.map((cell, cellIndex) => (
                  <td key={`${row[0]}-${cellIndex}`} className={`border border-slate-300 p-2 ${cellIndex > 0 ? 'text-right font-mono' : ''}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-xs text-slate-400">
          * Boss Key Mode Active. Press the button in the top right to resume CRUSH ANALYTICS 2.0.
        </p>
      </div>
    </div>
  );
}
