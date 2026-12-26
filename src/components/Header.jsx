import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown, Menu, X } from 'lucide-react';
import { navigation, sectionIds } from '../data/navigation.js';
import { profile } from '../data/profile.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import ResumeButton from './ResumeButton.jsx';

const toSection = (id) => (id === 'home' ? '/' : `/#${id}`);
const isActive = (item, active) =>
  active !== null &&
  (item.section === active || Boolean(item.covers?.includes(active)) || Boolean(item.children?.some((child) => child.section === active)));
const linkClass = (active) =>
  `inline-flex min-h-11 items-center rounded px-3 text-[0.95rem] transition-colors hover:text-text ${active ? 'text-text' : 'text-muted'}`;

function ActiveMark({ show }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-3 bottom-1 h-0.5 origin-left bg-blue transition-transform duration-300 ${show ? 'scale-x-100' : 'scale-x-0'}`}
    />
  );
}

function Dropdown({ item, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const holdsActive = isActive(item, active);
  const menuId = `menu-${item.label.toLowerCase()}`;

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`${linkClass(holdsActive)} gap-1`}
      >
        {item.label}
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <ActiveMark show={holdsActive} />
      <ul
        id={menuId}
        hidden={!open}
        className="absolute top-full left-0 mt-1 min-w-56 rounded-lg border border-line bg-panel p-1.5 shadow-xl shadow-black/40"
      >
        {item.children.map((child) => (
          <li key={child.section}>
            <Link
              to={toSection(child.section)}
              onClick={() => setOpen(false)}
              aria-current={child.section === active ? 'true' : undefined}
              className={`flex min-h-11 items-center rounded px-3 transition-colors hover:bg-raised ${child.section === active ? 'text-text' : 'text-muted'}`}
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const active = useActiveSection(sectionIds, pathname === '/');
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const mobileLinks = navigation.flatMap((item) => item.children ?? [item]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" onClick={() => setMenuOpen(false)} className="font-display text-xl font-bold tracking-tight">
          {profile.shortName}
        </Link>
        <ul className="hidden items-center lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <Dropdown key={item.label} item={item} active={active} />
            ) : (
              <li key={item.section} className="relative">
                <Link
                  to={toSection(item.section)}
                  aria-current={isActive(item, active) ? 'true' : undefined}
                  className={linkClass(isActive(item, active))}
                >
                  {item.label}
                </Link>
                <ActiveMark show={isActive(item, active)} />
              </li>
            ),
          )}
        </ul>
        <div className="hidden lg:block">
          <ResumeButton />
        </div>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded lg:hidden"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-ink px-5 pt-4 pb-10 sm:px-8 lg:hidden"
      >
        <ul>
          {mobileLinks.map((item) => (
            <li key={item.section}>
              <Link
                to={toSection(item.section)}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item, active) ? 'true' : undefined}
                className={`flex min-h-12 items-center border-b border-line font-display text-xl ${isActive(item, active) ? 'text-blue' : 'text-text'}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ResumeButton className="mt-6 w-full" onClick={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
