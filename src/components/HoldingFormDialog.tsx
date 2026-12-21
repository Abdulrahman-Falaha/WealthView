import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ASSET_CLASSES, SECTORS } from '../types/portfolio';
import type { AssetClass, Holding, Sector } from '../types/portfolio';
import { formatCurrency } from '../lib/format';
import { Modal, btnPrimary, btnSecondary } from './Modal';

interface Props {
  initial?: Holding;
  existingTickers: string[];
  onSave: (h: Omit<Holding, 'id'>) => void;
  onClose: () => void;
}

interface FormState {
  name: string;
  ticker: string;
  assetClass: AssetClass;
  sector: Sector;
  quantity: string;
  avgPrice: string;
  currentPrice: string;
}

const input =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20';

export function HoldingFormDialog({ initial, existingTickers, onSave, onClose }: Props) {
  const [form, setForm] = useState<FormState>(() => ({
    name: initial?.name ?? '',
    ticker: initial?.ticker ?? '',
    assetClass: initial?.assetClass ?? 'Equities',
    sector: initial?.sector ?? 'Technology',
    quantity: initial ? String(initial.quantity) : '',
    avgPrice: initial ? String(initial.avgPrice) : '',
    currentPrice: initial ? String(initial.currentPrice) : '',
  }));
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const num = (s: string) => (s.trim() === '' ? NaN : Number(s));
  const ticker = form.ticker.trim().toUpperCase();
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.name.trim()) errors.name = 'Required';
  if (!ticker) errors.ticker = 'Required';
  else if (existingTickers.includes(ticker)) errors.ticker = 'Ticker already in portfolio';
  if (!(num(form.quantity) > 0)) errors.quantity = 'Must be greater than 0';
  if (!(num(form.avgPrice) >= 0)) errors.avgPrice = 'Must be 0 or more';
  if (!(num(form.currentPrice) >= 0)) errors.currentPrice = 'Must be 0 or more';
  const valid = Object.keys(errors).length === 0;

  const preview = valid ? num(form.quantity) * num(form.currentPrice) : null;

  function submit(e?: FormEvent) {
    e?.preventDefault();
    setSubmitted(true);
    if (!valid) return;
    onSave({
      name: form.name.trim(),
      ticker,
      assetClass: form.assetClass,
      sector: form.sector,
      quantity: num(form.quantity),
      avgPrice: num(form.avgPrice),
      currentPrice: num(form.currentPrice),
    });
  }

  const field = (key: keyof FormState, label: string, el: ReactNode) => (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
      {el}
      {submitted && errors[key] && <span className="mt-1 block text-xs text-rose-600">{errors[key]}</span>}
    </label>
  );

  return (
    <Modal
      title={initial ? `Edit ${initial.ticker}` : 'Add holding'}
      onClose={onClose}
      footer={
        <>
          <button className={btnSecondary} onClick={onClose}>Cancel</button>
          <button className={btnPrimary} onClick={() => submit()}>{initial ? 'Save changes' : 'Add holding'}</button>
        </>
      }
    >
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <div className="col-span-2">{field('name', 'Asset name', <input className={input} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Alphabet Inc." autoFocus />)}</div>
        {field('ticker', 'Ticker', <input className={`${input} font-mono uppercase`} value={form.ticker} onChange={(e) => set('ticker', e.target.value)} placeholder="GOOGL" />)}
        {field('assetClass', 'Asset class', (
          <select className={input} value={form.assetClass} onChange={(e) => set('assetClass', e.target.value as AssetClass)}>
            {ASSET_CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        ))}
        <div className="col-span-2">{field('sector', 'Sector (used for concentration checks)', (
          <select className={input} value={form.sector} onChange={(e) => set('sector', e.target.value as Sector)}>
            {SECTORS.map((s) => <option key={s}>{s}</option>)}
          </select>
        ))}</div>
        {field('quantity', 'Quantity', <input className={input} type="number" min="0" step="any" inputMode="decimal" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />)}
        {field('avgPrice', 'Avg. purchase price ($)', <input className={input} type="number" min="0" step="any" inputMode="decimal" value={form.avgPrice} onChange={(e) => set('avgPrice', e.target.value)} />)}
        <div className="col-span-2 sm:col-span-1">{field('currentPrice', 'Current price ($, simulated)', <input className={input} type="number" min="0" step="any" inputMode="decimal" value={form.currentPrice} onChange={(e) => set('currentPrice', e.target.value)} />)}</div>
        <div className="col-span-2 flex items-end sm:col-span-1">
          <p className="w-full rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
            Market value: <span className="tabular font-semibold text-slate-900">{preview === null ? '—' : formatCurrency(preview)}</span>
          </p>
        </div>
        <button type="submit" className="hidden" />
      </form>
    </Modal>
  );
}
