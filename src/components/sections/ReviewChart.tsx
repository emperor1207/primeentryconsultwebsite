import { reviewStats, fmt } from '../../data/historical';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../lib/cn';

/** Horizontal bar chart of owner-reported MINIMUM review counts. Accessible as a list; bars are decorative. */
export function ReviewChart({ onDark }: { onDark?: boolean }) {
  const [ref, inView] = useInView<HTMLUListElement>();
  const max = Math.max(...reviewStats.map((s) => s.value));
  return (
    <div>
      <ul ref={ref} className="space-y-3" aria-label="Minimum reported reviews by category">
        {reviewStats.map((s) => (
          <li key={s.label} className="grid grid-cols-[6.5rem,1fr,3.5rem] items-center gap-3 sm:grid-cols-[8rem,1fr,4rem]">
            <span className={cn('text-sm font-medium', onDark ? 'text-white' : 'text-navy')}>{s.label}{s.rfe && <span className="sr-only"> (not a visa category)</span>}</span>
            <span className={cn('h-3.5 overflow-hidden rounded-full', onDark ? 'bg-white/10' : 'bg-navy/10')} aria-hidden="true">
              <span className={cn('block h-full rounded-full transition-all duration-[1400ms] ease-out', s.rfe ? (onDark ? 'bg-white/70' : 'bg-navy-700') : 'bg-gold')} style={{ width: inView ? `${Math.max(2, (s.value / max) * 100)}%` : '0%' }} />
            </span>
            <span className={cn('text-right font-serif text-lg font-semibold', onDark ? 'text-white' : 'text-navy')}>{fmt(s)}</span>
          </li>
        ))}
      </ul>
      <p className={cn('mt-5 text-xs', onDark ? 'text-white/70' : 'text-ink/70')}>Minimum reported reviews, supplied by the business owner. A plus sign means &ldquo;at least&rdquo;. RFE is not a visa category and may overlap other rows.</p>
    </div>
  );
}
