import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { PerformancePoint } from '../types/portfolio';
import { periodReturn } from '../lib/calculations';
import { formatCompactCurrency, formatCurrency, formatDate, formatSignedCurrency, formatSignedPct, signColor } from '../lib/format';
import { Card } from './Card';

const PERIODS = [
  { key: '3M', months: 3 },
  { key: '6M', months: 6 },
  { key: '12M', months: 12 },
] as const;
type PeriodKey = (typeof PERIODS)[number]['key'];

export function PerformanceChart({ series }: { series: PerformancePoint[] }) {
  const [period, setPeriod] = useState<PeriodKey>('12M');

  const points = useMemo(() => {
    const months = PERIODS.find((p) => p.key === period)!.months;
    return series.slice(-(months + 1)); // N months = N+1 month-end points
  }, [series, period]);

  const { change, pct } = periodReturn(points);
  const hasData = points.some((p) => p.value > 0);

  return (
    <Card
      title="Portfolio Performance"
      subtitle="Simulated month-end values · illustrative only, not actual historical returns"
      className="h-full"
      action={
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="Period">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              aria-pressed={period === p.key}
              className={`rounded-md px-3 py-1 text-xs font-medium ${period === p.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {p.key}
            </button>
          ))}
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className={`tabular text-2xl font-semibold ${signColor(change)}`}>{formatSignedPct(pct)}</span>
        <span className={`tabular text-sm ${signColor(change)}`}>{formatSignedCurrency(change)}</span>
        {points.length > 1 && (
          <span className="text-xs text-slate-500">
            {formatCurrency(points[0].value)} on {formatDate(points[0].date)} → {formatCurrency(points[points.length - 1].value)} on {formatDate(points[points.length - 1].date)}
          </span>
        )}
      </div>

      {hasData ? (
        <div className="min-h-64 flex-1">
          <ResponsiveContainer>
            <AreaChart data={points} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#257de0" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#257de0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#eef2f7" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={(d: string) => formatDate(d, { month: 'short' })}
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
                minTickGap={12}
              />
              <YAxis
                tickFormatter={(v: number) => formatCompactCurrency(v)}
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                width={60}
                domain={['auto', 'auto']}
              />
              <Tooltip
                formatter={(v) => [formatCurrency(Number(v)), 'Portfolio value']}
                labelFormatter={(d) => formatDate(String(d))}
                contentStyle={{ borderRadius: 8, borderColor: '#e2e8f0', fontSize: 12 }}
                cursor={{ stroke: '#94a3b8', strokeDasharray: '3 3' }}
              />
              <Area type="monotone" dataKey="value" stroke="#257de0" strokeWidth={2} fill="url(#perfFill)" activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-slate-500">No portfolio value to chart.</p>
      )}
    </Card>
  );
}
