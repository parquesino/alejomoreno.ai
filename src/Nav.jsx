import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Logo = () => (
  <Link to="/" className="rv-brand">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 10 L85 90 L70 90 L50 40 L30 90 L15 90 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="15" r="5" fill="currentColor" />
    </svg>
    <span className="rv-brand-name">
      ALEJO MORENO<span className="ai">.ai</span>
    </span>
  </Link>
);

const LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Frontier Firms', to: '/frontier-firms/' },
  { label: 'Otros servicios', to: '/servicios/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'Manifiesto', to: '/manifiesto/' },
];

const FRONTIER_ALIASES = ['/frontier-firms', '/negocios-predecibles', '/cimientos'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '') || '/';

  const isActive = (to) =>
    to === '/frontier-firms/'
      ? FRONTIER_ALIASES.includes(path)
      : path === (to.replace(/\/+$/, '') || '/');

  return (
    <>
      <nav className="rv-nav">
        <div className="rv-nav-inner">
          <Logo />

          <div className="rv-nav-links">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className={`rv-nav-link${isActive(l.to) ? ' is-active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <button
            className="rv-nav-burger"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="rv-nav-mobile">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className={isActive(l.to) ? 'is-active' : ''}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
