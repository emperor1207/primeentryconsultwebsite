import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { cn } from '../../lib/cn';
import { ourWorkLinks, serviceLinks } from './navData';

function Group({ label, open, toggle, children }: { label: string; open: boolean; toggle: () => void; children: React.ReactNode }) {
  return (
    <li>
      <button type="button" aria-expanded={open} onClick={toggle} className="flex w-full items-center justify-between rounded-md px-3 py-3.5 text-base font-medium text-navy hover:bg-paper">
        {label} <ChevronDown aria-hidden="true" size={18} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="mb-2 ml-3 border-l border-gold/50 pl-3">{children}</div>}
    </li>
  );
}

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [group, setGroup] = useState<'services' | 'work' | null>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  if (!open) return null;
  const row = ({ isActive }: { isActive: boolean }) => cn('block rounded-md px-3 py-3.5 text-base font-medium text-navy hover:bg-paper', isActive && 'bg-paper');
  const sub = 'block rounded-md px-3 py-2.5 text-sm text-navy hover:bg-paper';
  return (
    <div id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-navy/10 bg-white lg:hidden">
      <nav aria-label="Mobile" className="container-x py-4">
        <ul>
          <li><NavLink to="/" end className={row}>Home</NavLink></li>
          <li><NavLink to="/about" className={row}>About</NavLink></li>
          <Group label="Services" open={group === 'services'} toggle={() => setGroup(group === 'services' ? null : 'services')}>
            <Link to="/services" className={cn(sub, 'font-semibold text-gold-700')}>All services</Link>
            {serviceLinks.map((s) => <Link key={s.to} to={s.to} className={sub}>{s.label}</Link>)}
          </Group>
          <Group label="Our Work" open={group === 'work'} toggle={() => setGroup(group === 'work' ? null : 'work')}>
            {ourWorkLinks.map((l) => <Link key={l.to} to={l.to} className={sub}>{l.label}</Link>)}
          </Group>
          <li><NavLink to="/testimonials" className={row}>Testimonials</NavLink></li>
          <li><NavLink to="/resources" className={row}>Resources</NavLink></li>
          <li><NavLink to="/contact" className={row}>Contact</NavLink></li>
        </ul>
        <ButtonLink to="/get-started" className="mt-4 w-full" arrow>Get Started</ButtonLink>
      </nav>
    </div>
  );
}
