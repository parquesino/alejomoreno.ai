import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import XLogo from './XLogo';

export default function Footer() {
  return (
    <footer className="rv-footer">
      <div className="rv-wrap">
        <div className="rv-footer-top">
          <div>
            <p className="rv-footer-brand">
              ALEJO MORENO<span>.ai</span>
            </p>
            <p className="rv-footer-tag">Orden antes que IA.</p>
          </div>

          <div>
            <p className="rv-footer-k">Contacto</p>
            <ul className="rv-footer-list">
              <li>
                <Phone size={14} />
                <a href="tel:+34655328878">+34 655 328 878</a>
              </li>
              <li>
                <Mail size={14} />
                <a href="mailto:alejo@alejomoreno.ai">alejo@alejomoreno.ai</a>
              </li>
              <li>
                <Linkedin size={14} />
                <a
                  href="https://www.linkedin.com/in/alejomoreno/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/alejomoreno
                </a>
              </li>
              <li>
                <XLogo size={13} />
                <a href="https://x.com/alejomoreno" target="_blank" rel="noopener noreferrer">
                  x.com/alejomoreno
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="rv-footer-k">Datos legales</p>
            <ul className="rv-footer-legal">
              <li>
                <MapPin size={14} />
                <span>Rúa Río Neira 25, 2 Derecha, Lugo, Galicia, España</span>
              </li>
              <li>Alejandro Moreno Azcárate</li>
              <li>NIF Y4877206R</li>
            </ul>
          </div>
        </div>

        <div className="rv-footer-bottom">
          <p>© 2026 Alejandro Moreno Azcárate · Todos los derechos reservados.</p>
          <nav aria-label="Pie de página">
            <Link to="/">Inicio</Link>
            <Link to="/frontier-firms/">Frontier Firms</Link>
            <Link to="/servicios/">Otros servicios</Link>
            <Link to="/blog/">Blog</Link>
            <Link to="/manifiesto/">Manifiesto</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
