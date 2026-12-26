import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { ButtonLink } from '../ui/Button';
import { cn } from '../../lib/cn';
import { MobileMenu } from './MobileMenu';
import { ourWorkLinks, serviceLinks } from './navData';

const linkCls = ({ isActive }: { isActive: boolean }) =>
  cn('relative whitespace-nowrap rounded px-2.5 py-2 text-[0.9rem] font-medium text-navy/85 transition hover:text-navy after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100', isActive && 'text-navy after:scale-x-100');

function Dropdown({ id, label, active, open, setOpen, children }: { id: string; label: string; active: boolean; open: boolean; setOpen: (v: boolean) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', click); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', click); document.removeEventListener('keydown', key); };
  }, [open, setOpen]);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className={cn('flex items-center gap-1 whitespace-nowrap rounded px-2.5 py-2 text-[0.9rem] font-medium text-navy/85 transition hover:text-navy', (open || active) && 'text-navy')}>
        {label} <ChevronDown aria-hidden="true" size={16} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div id={id}>{children}</div>}
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<'services' | 'work' | null>(null);
  const [mobile, setMobile] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setMenu(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8); on();
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={cn('no-print sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow', scrolled ? 'border-navy/10 shadow-[0_6px_24px_-14px_rgba(16,29,49,.35)]' : 'border-transparent')}>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center lg:flex">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <Dropdown id="services-menu" label="Services" active={pathname.startsWith('/services')} open={menu === 'services'} setOpen={(v) => setMenu(v ? 'services' : null)}>
            <div className="absolute left-1/2 top-full w-[40rem] -translate-x-1/2 pt-3">
              <div className="rounded-xl border border-navy/10 bg-white p-6 shadow-lift">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-0.5">
                  {serviceLinks.map((s) => <li key={s.to}><Link to={s.to} className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-navy hover:bg-paper"><Icon name={s.icon} size={18} className="text-gold-700" />{s.label}</Link></li>)}
                </ul>
                <Link to="/services" className="link-arrow mt-4 inline-flex text-sm">View all services &rarr;</Link>
              </div>
            </div>
          </Dropdown>
          <Dropdown id="work-menu" label="Our Work" active={pathname.startsWith('/our-work')} open={menu === 'work'} setOpen={(v) => setMenu(v ? 'work' : null)}>
            <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
              <ul className="rounded-xl border border-navy/10 bg-white p-3 shadow-lift">
                {ourWorkLinks.map((l) => <li key={l.to}><Link to={l.to} className="block rounded-md px-3 py-2.5 hover:bg-paper"><span className="block text-sm font-semibold text-navy">{l.label}</span><span className="block text-xs text-ink/70">{l.blurb}</span></Link></li>)}
              </ul>
            </div>
          </Dropdown>
          <NavLink to="/testimonials" className={linkCls}>Testimonials</NavLink>
          <NavLink to="/resources" className={linkCls}>Resources</NavLink>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink to="/get-started" small className="hidden sm:inline-flex">Get Started</ButtonLink>
          <button type="button" className="rounded-md p-2 text-navy hover:bg-paper lg:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((v) => !v)}>
            {mobile ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
          </button>
        </div>
      </div>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
    </header>
  );
}
