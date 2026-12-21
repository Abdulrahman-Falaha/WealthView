import { LineChart } from 'lucide-react';

const LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#performance', label: 'Performance' },
  { href: '#allocation', label: 'Allocation' },
  { href: '#insights', label: 'Insights' },
  { href: '#holdings', label: 'Holdings' },
];

export function TopNav() {
  return (
    <nav className="sticky top-0 z-40 bg-navy-900 text-slate-300 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#overview" className="flex shrink-0 items-center gap-2 py-3 text-sm font-semibold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400">
            <LineChart size={16} />
          </span>
          WealthView
        </a>
        <ul className="-mx-1 flex min-w-0 gap-1 overflow-x-auto text-sm">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="block whitespace-nowrap rounded-md px-3 py-1.5 hover:bg-navy-800 hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
