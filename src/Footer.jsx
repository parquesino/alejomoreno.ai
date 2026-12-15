import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import XLogo from './XLogo';

export default function Footer({ variant = 'default' }) {
  return (
    <footer
      className={`${variant === 'revista' ? 'footer-revista ' : ''}bg-slate-950 border-t border-white/5 pt-14 pb-8`}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="text-lg font-bold text-white mb-2">
              ALEJO MORENO<span className="text-cyan-400">.ai</span>
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Orden antes que IA.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
              Contacto
            </p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 shrink-0 text-cyan-400" />
                <a href="tel:+34655328878" className="hover:text-cyan-400 transition-colors">
                  +34 655 328 878
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 shrink-0 text-cyan-400" />
                <a
                  href="mailto:alejo@alejomoreno.ai"
                  className="hover:text-cyan-400 transition-colors"
                >
                  alejo@alejomoreno.ai
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Linkedin size={14} className="mt-0.5 shrink-0 text-cyan-400" />
                <a
                  href="https://www.linkedin.com/in/alejomoreno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  linkedin.com/in/alejomoreno
                </a>
              </li>
              <li className="flex items-start gap-2">
                <XLogo size={13} className="mt-0.5 shrink-0 text-cyan-400" />
                <a
                  href="https://x.com/alejomoreno"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  x.com/alejomoreno
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
              Datos legales
            </p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gray-600" />
                <span>Rúa Río Neira 25, 2 Derecha, Lugo, Galicia, España</span>
              </li>
              <li>Alejandro Moreno Azcárate</li>
              <li>NIF Y4877206R</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2026 Alejandro Moreno Azcárate · Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <Link to="/" className="hover:text-cyan-400 transition-colors">
              Inicio
            </Link>
            <Link to="/frontier-firms" className="hover:text-cyan-400 transition-colors">
              Frontier Firms
            </Link>
            <Link to="/servicios" className="hover:text-cyan-400 transition-colors">
              Otros servicios
            </Link>
            <Link to="/blog" className="hover:text-cyan-400 transition-colors">
              Blog
            </Link>
            <Link to="/manifiesto" className="hover:text-cyan-400 transition-colors">
              Manifiesto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
