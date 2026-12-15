import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group cursor-pointer">
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400">
        <path
          d="M50 10 L85 90 L70 90 L50 40 L30 90 L15 90 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="15" r="4" fill="currentColor" />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="text-lg font-bold tracking-tight text-white leading-none">
        ALEJO<span className="text-gray-400">MORENO</span>
        <span className="text-cyan-400">.ai</span>
      </span>
    </div>
  </Link>
);

const LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Frontier Firms', to: '/frontier-firms' },
  { label: 'Otros servicios', to: '/servicios' },
  { label: 'Blog', to: '/blog' },
  { label: 'Manifiesto', to: '/manifiesto' },
];

const FRONTIER_ALIASES = ['/frontier-firms', '/negocios-predecibles', '/cimientos'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (to) =>
    to === '/frontier-firms'
      ? FRONTIER_ALIASES.includes(location.pathname)
      : location.pathname === to;

  const linkClass = (to) =>
    `text-sm font-medium transition-colors ${
      isActive(to) ? 'text-cyan-400' : 'text-slate-200 hover:text-cyan-400'
    }`;

  return (
    <>
      <nav className="fixed w-full z-50 bg-slate-950/85 backdrop-blur-md border-b border-white/5 py-4">
        <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
          <Logo />

          <div className="hidden md:flex items-center gap-7">
            {LINKS.map((l) => (
              <Link key={l.label} to={l.to} className={linkClass(l.to)}>
                {l.label}
              </Link>
            ))}
          </div>

          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-6 text-xl">
            {LINKS.map((l) => (
              <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
