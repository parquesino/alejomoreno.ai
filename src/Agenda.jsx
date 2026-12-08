import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import Nav from './Nav';

const CALENDAR_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1ejcq_xy6nvJEWG3HDYQn9Jt3zrglOzl9XfMq-Gxy6fwmlGx79fUsoDEXpIYoXEjq_y_Lvbo6n?gv=true';

export default function Agenda() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-36 pb-12 md:pt-44 md:pb-14 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-4xl relative">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
            Llamada de encaje · 30 minutos
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mt-6 mb-5 leading-[1.05]">
            30 minutos para ver
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              si encajamos.
            </span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            No es una llamada de ventas. Es para entender tu negocio y decirte si soy la persona
            adecuada. Si no lo soy, te lo digo en la llamada.
          </p>
        </div>
      </header>

      <section className="pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
              <h2 className="font-bold text-white mb-4">Qué pasa en la llamada</h2>
              <ul className="space-y-3 text-sm text-gray-300">
                {[
                  'Me cuentas qué has intentado con IA y qué no funcionó.',
                  'Vemos si tu negocio es del tipo que puedo ayudar.',
                  'Te digo el siguiente paso, encaje o no.',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <h2 className="font-bold text-white mb-4">Qué no es</h2>
              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  'No es un diagnóstico: no hay documento ni análisis profundo.',
                  'No es una demo de herramientas.',
                  'No es una llamada para convencerte de nada.',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <XCircle size={16} className="text-gray-600 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white overflow-hidden">
            <iframe
              src={CALENDAR_URL}
              style={{ border: 0 }}
              width="100%"
              height="640"
              frameBorder="0"
              title="Reservar llamada de 30 minutos"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-6 text-center">
            <p className="text-white font-semibold mb-2">
              Los 3 primeros diagnósticos de esta etapa son gratuitos.
            </p>
            <p className="text-sm text-gray-400">
              Si después de la llamada encajamos, el siguiente paso es el Diagnóstico de Orden. A
              cambio de la gratuidad, te pido que me dejes documentar el resultado como caso.
            </p>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-400 transition-colors"
            >
              Prefiero empezar por el test <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 ALEJO MORENO.ai · Negocios Predecibles</p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-cyan-400">Inicio</Link>
            <Link to="/servicios" className="hover:text-cyan-400">Servicios</Link>
            <a href="mailto:alejo@alejomoreno.ai" className="hover:text-cyan-400">
              alejo@alejomoreno.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
