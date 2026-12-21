import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { AllocationSlice } from '../types/portfolio';
import { formatCompactCurrency, formatCurrency, formatPct } from '../lib/format';
import { ALLOCATION_COLORS } from './allocationColors';
import { Card } from './Card';

export function AllocationChart({ allocation, totalValue }: { allocation: AllocationSlice[]; totalValue: number }) {
  const data = allocation.filter((a) => a.value > 0);

  return (
    <Card title="Asset Allocation" subtitle="Share of total market value by asset class" className="h-full">
      {totalValue === 0 ? (
        <p className="py-16 text-center text-sm text-slate-500">Add holdings to see the allocation.</p>
      ) : (
        <div className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col 2xl:flex-row">
          <div className="relative h-52 w-52 shrink-0">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="assetClass" innerRadius="64%" outerRadius="100%" stroke="#fff" strokeWidth={2} isAnimationActive={false}>
                  {data.map((a) => (
                    <Cell key={a.assetClass} fill={ALLOCATION_COLORS[a.assetClass]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, _name, item) => [`${formatCurrency(Number(value))} (${formatPct((item.payload as AllocationSlice).pct)})`, (item.payload as AllocationSlice).assetClass]}
                  contentStyle={{ borderRadius: 8, borderColor: '#e2e8f0', fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[11px] uppercase tracking-wide text-slate-500">Total</span>
              <span className="tabular text-lg font-semibold text-slate-900">{formatCompactCurrency(totalValue)}</span>
            </div>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                <th className="pb-2 font-medium">Class</th>
                <th className="pb-2 text-right font-medium">Value</th>
                <th className="w-20 pb-2 pl-6 text-right font-medium">Weight</th>
              </tr>
            </thead>
            <tbody>
              {allocation.map((a) => (
                <tr key={a.assetClass} className="border-t border-slate-100">
                  <td className="py-2">
                    <span className="flex items-center gap-2 text-slate-700">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: ALLOCATION_COLORS[a.assetClass] }} />
                      {a.assetClass}
                    </span>
                  </td>
                  <td className="tabular py-2 text-right text-slate-900">{formatCurrency(a.value)}</td>
                  <td className="tabular py-2 pl-6 text-right font-medium text-slate-900">{formatPct(a.pct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
