import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck, X } from 'lucide-react';
import type { SampleDoc } from '../../types';
import { useFocusTrap } from '../../hooks/useFocusTrap';

/**
 * View-only document reader: every page is shown in one scrolling column (images load as you scroll).
 * There is no PDF behind it and no download control. Pages are redacted and watermarked in the image itself.
 */
export function SampleViewer({ sample, onClose }: { sample: SampleDoc; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(1);
  const n = sample.pages.length;
  useFocusTrap(ref, true, onClose);

  useEffect(() => {
    const root = scroller.current; if (!root || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setCur(Number((vis.target as HTMLElement).dataset.page));
    }, { root, threshold: [0.25, 0.5, 0.75] });
    root.querySelectorAll('[data-page]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sample.id]);

  const go = (page: number) => {
    const p = Math.max(1, Math.min(n, page));
    const el = scroller.current?.querySelector<HTMLElement>(`[data-page="${p}"]`);
    if (el && scroller.current) scroller.current.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' });
    setCur(p);
  };

  return (
    <div className="sample-viewer fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 backdrop-blur-sm sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="viewer-title" className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-white shadow-lift sm:h-[94vh] sm:rounded-xl">
        <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-5 py-4">
          <div><p className="eyebrow">{sample.docType}{sample.visa ? ` \u00b7 ${sample.visa}` : ''}</p><h2 id="viewer-title" className="mt-1 font-serif text-xl font-semibold text-navy">{sample.title}</h2></div>
          <button type="button" onClick={onClose} aria-label="Close preview" className="rounded-md p-2 text-navy hover:bg-paper"><X aria-hidden="true" size={22} /></button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-gold/30 bg-[#FBF7EE] px-5 py-2.5 text-xs text-ink/80">
          <p className="flex items-center gap-2"><ShieldCheck aria-hidden="true" size={16} className="shrink-0 text-gold-700" />View only. Names and identifying information are concealed. All {n} pages are shown; scroll to read.</p>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded border border-navy/20 bg-white p-1.5 hover:border-navy disabled:opacity-40" onClick={() => go(cur - 1)} disabled={cur <= 1} aria-label="Previous page"><ChevronUp aria-hidden="true" size={16} /></button>
            <label className="flex items-center gap-1.5 font-medium text-navy">Page
              <select value={cur} onChange={(e) => go(Number(e.target.value))} className="rounded border border-navy/25 bg-white px-1.5 py-1 text-xs">
                {sample.pages.map((_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select> of {n}</label>
            <button type="button" className="rounded border border-navy/20 bg-white p-1.5 hover:border-navy disabled:opacity-40" onClick={() => go(cur + 1)} disabled={cur >= n} aria-label="Next page"><ChevronDown aria-hidden="true" size={16} /></button>
          </div>
        </div>
        <div ref={scroller} tabIndex={0} aria-label={`${sample.title}, all ${n} pages`} className="relative min-h-0 flex-1 overflow-y-auto bg-[#E8EBF0] p-3 sm:p-6" onContextMenu={(e) => e.preventDefault()}>
          {sample.pages.map((src, i) => (
            <div key={src} data-page={i + 1} className="mx-auto mb-4 w-full max-w-3xl bg-white shadow-lift" style={{ aspectRatio: sample.ratio }}>
              <img src={src} alt={`${sample.title}, page ${i + 1} of ${n} (names concealed)`} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable={false} className="sample-image block h-full w-full" />
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Page {cur} of {n}</p>
      </div>
    </div>
  );
}
