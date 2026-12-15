import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '@/assets/brand/dye-wordmark-cobalt.svg';

import { calendar, featured, services, studio } from '@/data/links';

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="doyoueven.ai home">
      <img src={logo} alt="DYE" width="418" height="150" />
      <span />
    </Link>
  );
}

export default function Navigation() {
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const firstMenu = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  function close() {
    setExpanded(null);
    setMobile(false);
  }
  const useScrollEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  useScrollEffect(() => {
    close();
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
  useEffect(() => {
    if (mobile) firstMenu.current?.focus({ preventScroll: true });
  }, [mobile]);
  useEffect(() => {
    function outside(e: Event) {
      if (!nav.current?.contains(e.target as Node)) close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  function dropdown(name: string, links: string[][]) {
    const open = expanded === name;
    const active = links.some(
      ([, url]) => location.pathname === url || location.pathname.startsWith(url + '/'),
    );
    return (
      <div
        className="nav-services"
        onBlur={(e) => {
          // Don't collapse the mobile list between a pointer press and its click.
          if (!mobile && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(null);
        }}
      >
        <button
          ref={name === 'Services' ? firstMenu : undefined}
          aria-expanded={open}
          className={active ? 'active' : ''}
          onClick={() => setExpanded(open ? null : name)}
        >
          {name} <ChevronDown size={15} />
        </button>
        {open && (
          <div className="dropdown">
            {links.map(([label, url]) => (
              <NavLink key={url} to={url} onClick={close}>
                {label}
                <ArrowUpRight size={15} />
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <header className="site-header">
      <nav
        className="shell"
        aria-label="Main"
        ref={nav}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return;
          if (expanded) {
            setExpanded(null);
            nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
          } else if (mobile) {
            close();
            menu.current?.focus();
          }
        }}
      >
        <Brand />
        <div id="navigation" className={'nav-links' + (mobile ? ' show' : '')}>
          {dropdown('Services', services)}
          {featured.map(([label, url]) => (
            <NavLink key={url} to={url} onClick={close}>
              {label}
            </NavLink>
          ))}
          {dropdown('Studio', studio)}
          <NavLink to="/contact" onClick={close}>
            Contact
          </NavLink>
        </div>
        <a className="action dark" href={calendar} target="_blank" rel="noopener noreferrer">
          Book a call <ArrowUpRight size={17} />
        </a>
        <button
          ref={menu}
          className="hamburger"
          aria-label="Toggle navigation"
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setExpanded(null);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
