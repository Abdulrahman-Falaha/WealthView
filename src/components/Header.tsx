import { CalendarDays, FlaskConical, UserRound } from 'lucide-react';
import type { Client } from '../types/portfolio';
import { formatDate } from '../lib/format';

export function Header({ client, asOf }: { client: Client; asOf: string }) {
  const initials = client.name.split(' ').map((p) => p[0]).join('');
  return (
    <header id="overview" className="scroll-mt-20 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-base font-semibold text-white">
          {initials}
        </div>
        <div>
          <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">{client.name}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 font-medium text-blue-700">
              <UserRound size={12} /> {client.profile}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {client.status}
            </span>
            <span>Account {client.accountId}</span>
            <span>Advisor: {client.advisor}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-600">
          <CalendarDays size={14} /> Last updated {formatDate(asOf)}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 font-medium text-amber-800">
          <FlaskConical size={14} /> Simulated data · not live prices
        </span>
      </div>
    </header>
  );
}
