import { useMemo, useState } from 'react';
import type { Holding, HoldingMetrics } from './types/portfolio';
import { AS_OF_DATE, CLIENT, SAMPLE_HOLDINGS, SIMULATED_HISTORY_INDEX } from './data/sampleData';
import { buildPerformanceSeries, enrichHoldings, summarizePortfolio } from './lib/calculations';
import { generateInsights } from './lib/insights';
import { TopNav } from './components/TopNav';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { AllocationChart } from './components/AllocationChart';
import { PerformanceChart } from './components/PerformanceChart';
import { PortfolioInsights } from './components/PortfolioInsights';
import { HoldingsTable } from './components/HoldingsTable';
import { HoldingFormDialog } from './components/HoldingFormDialog';
import { Modal, btnDanger, btnSecondary } from './components/Modal';

type DialogState = { mode: 'add' } | { mode: 'edit'; holding: Holding } | { mode: 'delete'; holding: Holding } | null;

export default function App() {
  // Single source of truth: every figure on the page is derived from `holdings`.
  const [holdings, setHoldings] = useState<Holding[]>(SAMPLE_HOLDINGS);
  const [dialog, setDialog] = useState<DialogState>(null);

  const summary = useMemo(() => summarizePortfolio(holdings), [holdings]);
  const rows = useMemo(() => enrichHoldings(holdings), [holdings]);
  const insights = useMemo(() => generateInsights(holdings), [holdings]);
  const performance = useMemo(() => buildPerformanceSeries(SIMULATED_HISTORY_INDEX, summary.totalValue), [summary.totalValue]);

  const close = () => setDialog(null);

  function saveHolding(data: Omit<Holding, 'id'>) {
    if (dialog?.mode === 'edit') {
      const id = dialog.holding.id;
      setHoldings((hs) => hs.map((h) => (h.id === id ? { ...data, id } : h)));
    } else {
      setHoldings((hs) => [...hs, { ...data, id: crypto.randomUUID() }]);
    }
    close();
  }

  function deleteHolding(id: string) {
    setHoldings((hs) => hs.filter((h) => h.id !== id));
    close();
  }

  const editingId = dialog?.mode === 'edit' ? dialog.holding.id : null;
  const otherTickers = holdings.filter((h) => h.id !== editingId).map((h) => h.ticker.toUpperCase());

  return (
    <div className="min-h-screen">
      <TopNav />
      <main>
        <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
          <Header client={CLIENT} asOf={AS_OF_DATE} />
          <SummaryCards summary={summary} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div id="performance" className="scroll-mt-20">
              <PerformanceChart series={performance} />
            </div>
            <div id="allocation" className="scroll-mt-20">
              <AllocationChart allocation={summary.allocation} totalValue={summary.totalValue} />
            </div>
          </div>

          <div id="insights" className="scroll-mt-20">
            <PortfolioInsights insights={insights} />
          </div>

          <div id="holdings" className="scroll-mt-20">
            <HoldingsTable
              holdings={rows}
              onAdd={() => setDialog({ mode: 'add' })}
              onEdit={(h: HoldingMetrics) => setDialog({ mode: 'edit', holding: h })}
              onDelete={(h: HoldingMetrics) => setDialog({ mode: 'delete', holding: h })}
              onReset={() => setHoldings(SAMPLE_HOLDINGS)}
            />
          </div>

          <footer className="pb-4 text-center text-xs text-slate-400">
            WealthView demo · Fictional client and simulated prices for illustration only · Not investment advice
          </footer>
        </div>
      </main>

      {(dialog?.mode === 'add' || dialog?.mode === 'edit') && (
        <HoldingFormDialog
          initial={dialog.mode === 'edit' ? dialog.holding : undefined}
          existingTickers={otherTickers}
          onSave={saveHolding}
          onClose={close}
        />
      )}

      {dialog?.mode === 'delete' && (
        <Modal
          title="Delete holding"
          onClose={close}
          footer={
            <>
              <button className={btnSecondary} onClick={close}>Cancel</button>
              <button className={btnDanger} onClick={() => deleteHolding(dialog.holding.id)}>Delete</button>
            </>
          }
        >
          <p className="text-sm text-slate-600">
            Remove <span className="font-medium text-slate-900">{dialog.holding.name} ({dialog.holding.ticker})</span> from the portfolio? All totals, charts and insights will update.
          </p>
        </Modal>
      )}
    </div>
  );
}
