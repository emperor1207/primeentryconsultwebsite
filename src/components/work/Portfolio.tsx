import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { docTypes, samples, visaTags } from '../../data/samples';
import { SampleViewer } from './SampleViewer';
import { cn } from '../../lib/cn';

const PAGE = 12;

export function Portfolio() {
  const [params, setParams] = useSearchParams();
  const type = params.get('type') ?? 'All';
  const visa = params.get('category') ?? 'All';
  const open = samples.find((s) => s.id === params.get('sample')) ?? null;
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [type, visa]);
  const update = (mut: (p: URLSearchParams) => void) => { const p = new URLSearchParams(params); mut(p); setParams(p, { replace: true, preventScrollReset: true }); };

  const counts = useMemo(() => Object.fromEntries(docTypes.map((t) => [t, samples.filter((s) => s.docType === t).length])), []);
  const shown = samples.filter((s) => (type === 'All' || s.docType === type) && (visa === 'All' || s.visa === visa));

  const chip = (label: string, count: number) => (
    <button key={label} type="button" aria-pressed={type === label} onClick={() => update((p) => (label === 'All' ? p.delete('type') : p.set('type', label)))}
      className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', type === label ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>
      {label} <span className={cn('ml-1 text-xs', type === label ? 'text-gold-300' : 'text-ink/80')}>{count}</span>
    </button>
  );

  return (
    <div id="portfolio">
      <div role="group" aria-label="Filter portfolio by document category" className="flex flex-wrap gap-2.5">{chip('All', samples.length)}{docTypes.map((t) => chip(t, counts[t]))}</div>
      <div className="mb-10 mt-6 flex flex-wrap items-center gap-3">
        <label htmlFor="visa" className="text-sm font-semibold text-navy">Related category</label>
        <select id="visa" className="field-input !w-auto min-w-48" value={visa} onChange={(e) => update((p) => (e.target.value === 'All' ? p.delete('category') : p.set('category', e.target.value)))}>
          <option value="All">All categories</option>{visaTags.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
        <p className="text-sm text-ink/75" aria-live="polite">Showing {Math.min(limit, shown.length)} of {shown.length} documents</p>
      </div>
      <h3 className="sr-only">Portfolio documents</h3>
      <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {shown.slice(0, limit).map((s) => (
          <li key={s.id}>
            <article className="card card-hover group flex h-full flex-col overflow-hidden">
              <button type="button" onClick={() => update((p) => p.set('sample', s.id))} aria-label={`Preview ${s.title}`} className="block bg-paper p-5 text-left">
                <span className="relative mx-auto block aspect-[4/5] w-full max-w-[15rem] overflow-hidden rounded-sm bg-white shadow-lift ring-1 ring-navy/10">
                  <img src={s.cover} alt={`Redacted cover preview of ${s.title}`} loading="lazy" decoding="async" draggable={false} onContextMenu={(e) => e.preventDefault()} className="sample-image h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow">{s.docType}{s.visa ? ` \u00b7 ${s.visa}` : ''}</p>
                <h4 className="mt-2 font-serif text-xl font-semibold text-navy">{s.title}</h4>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{s.description}</p>
                <p className="mt-4 text-xs font-medium text-ink/70">{s.pages.length} pages, all viewable</p>
                <button type="button" onClick={() => update((p) => p.set('sample', s.id))} className="btn btn-secondary btn-sm mt-3 self-start"><Eye aria-hidden="true" size={16} /> View document</button>
              </div>
            </article>
          </li>))}
      </ul>
      {limit < shown.length && <div className="mt-12 text-center"><button type="button" className="btn btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>Show more documents ({shown.length - limit} remaining)</button></div>}
      {open && <SampleViewer sample={open} onClose={() => update((p) => p.delete('sample'))} />}
    </div>
  );
}
