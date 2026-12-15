import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const KickerRow = ({ left, right, dark = false }) => (
  <div className={`rv-kicker-row${dark ? ' is-dark' : ''}`}>
    <span className="a">{left}</span>
    {right ? <span className="b">{right}</span> : null}
  </div>
);

const pillClass = (ink, className) =>
  `rv-pill${ink ? ' rv-pill--ink' : ''}${className ? ` ${className}` : ''}`;

export const PillArrow = () => (
  <span className="rv-pill-arr" aria-hidden="true">
    <ArrowRight size={17} strokeWidth={2} />
  </span>
);

export const PillLink = ({ to, children, ink = false, className = '' }) => (
  <Link to={to} className={pillClass(ink, className)}>
    {children}
    <PillArrow />
  </Link>
);

export const PillA = ({ href, children, ink = false, className = '', ...rest }) => (
  <a href={href} className={pillClass(ink, className)} {...rest}>
    {children}
    <PillArrow />
  </a>
);

export const ArrowLink = ({ to, children, light = false, className = '' }) => (
  <Link
    to={to}
    className={`rv-arrow-link${light ? ' is-light' : ''}${className ? ` ${className}` : ''}`}
  >
    {children} <span aria-hidden="true">→</span>
  </Link>
);

export const ArrowLinkA = ({ href, children, light = false, className = '', ...rest }) => (
  <a
    href={href}
    className={`rv-arrow-link${light ? ' is-light' : ''}${className ? ` ${className}` : ''}`}
    {...rest}
  >
    {children} <span aria-hidden="true">→</span>
  </a>
);
