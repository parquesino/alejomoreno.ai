import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Database,
  BrainCircuit,
  ChevronDown,
  MessageCircle,
  AlertTriangle,
  Clock,
  Users,
  FileText,
  Shield,
  TrendingUp,
  Quote,
} from 'lucide-react';

import TestDespacho from './TestDespacho';
import Nav from './Nav';
import Footer from './Footer';

const WHATSAPP_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20hacer%20el%20test%20%22%C2%BFTu%20negocio%20funciona%20sin%20ti%3F%22';

const DIAGNOSTIC_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico';

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`py-20 md:py-28 scroll-mt-24 ${className}`}>
    <div className="container mx-auto px-6 max-w-6xl">{children}</div>
  </section>
);

const Eyebrow = ({ children }) => (
  <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cyan-400 mb-4">
    {children}
  </span>
);

const PrimaryCTA = ({ href, label, dark = false, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    {...(onClick ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    className={`inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all ${
      dark
        ? 'bg-white text-slate-950 hover:bg-cyan-50 shadow-[0_0_20px_rgba(255,255,255,0.15)]'
        : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]'
    }`}
  >
    {label}
    <ArrowRight size={20} />
  </a>
);

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-semibold text-white">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-cyan-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <p className="pb-5 text-gray-400 leading-relaxed">{a}</p>}
    </div>
  );
};

const Layer = ({ number, icon: Icon, title, subtitle, body, note }) => (
  <div className="relative border border-white/10 rounded-2xl p-8 bg-slate-900/60 hover:border-cyan-500/30 transition-colors">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-11 h-11 rounded-lg bg-cyan-950 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
        <Icon size={22} />
      </div>
      <div>
        <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gray-500">
          Etapa {number}
        </span>
        <h3 className="text-xl font-bold text-white leading-tight">{title}</h3>
      </div>
    </div>
    <p className="text-cyan-400 text-sm font-medium mb-3">{subtitle}</p>
    <p className="text-gray-400 leading-relaxed text-sm">{body}</p>
    {note && (
      <p className="mt-4 text-xs text-gray-500 border-t border-white/10 pt-4 italic">{note}</p>
    )}
  </div>
);

const Stat = ({ value, label, sub }) => (
  <div className="text-center p-6">
    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{value}</div>
    <div className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-1">{label}</div>
    {sub && <div className="text-xs text-gray-500">{sub}</div>}
  </div>
);

const Zoom = ({ src, alt, children }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in text-left"
        aria-label={`Ampliar: ${alt}`}
      >
        {children}
        <span className="absolute inset-0 flex items-center justify-center bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-slate-950/90 border border-white/20 text-[11px] font-bold text-white">
            Ampliar
          </span>
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <img
            src={src}
            alt={alt}
            className="max-h-[92vh] max-w-full object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <span className="absolute top-4 right-4 md:top-6 md:right-6 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white">
            Cerrar ✕
          </span>
        </div>
      )}
    </>
  );
};

const SofiShot = ({ src, alt, url, badge, className = '' }) => (
  <figure className={`relative ${className}`}>
    <Zoom src={src} alt={alt}>
      <div className="rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-white">
        <div className="h-8 bg-slate-950 border-b border-white/5 flex items-center gap-2 px-4">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
          <span className="ml-3 px-3 py-1 rounded-md bg-slate-900 border border-white/5 text-[10px] text-gray-500">
            {url}
          </span>
        </div>
        <img src={src} alt={alt} className="w-full" loading="lazy" />
      </div>
    </Zoom>
    {badge && (
      <div className="absolute -top-3 right-3 px-3 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold shadow-lg pointer-events-none">
        {badge}
      </div>
    )}
  </figure>
);

export default function NegociosPredecibles() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="tema-editorial min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* NAV */}
      <Nav />

      <header className="relative pt-40 pb-20 md:pt-52 md:pb-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-5xl text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-medium tracking-wide uppercase text-cyan-400">
              Para dueños de servicios que quieren escalar
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.05]">
            Convierte lo que sabes
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              en una empresa que escala.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 font-medium mb-6">
            Tú en el crecimiento. Un sistema en la operación.
          </p>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Convierto tu conocimiento, tus reglas y tu experiencia en un sistema que opera. Y te saco
            de la operación para que decidas hacia dónde vas y cómo vas a crecer.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              to="/agenda"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
            >
              Reservar 30 minutos <ArrowRight size={20} />
            </Link>
            <a
              href="#metodo"
              onClick={(e) => scrollToSection(e, 'metodo')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 hover:border-cyan-500/50 text-white font-bold transition-all"
            >
              Ver el método
            </a>
          </div>

          <a
            href="#caso"
            onClick={(e) => scrollToSection(e, 'caso')}
            className="inline-flex items-center gap-2 mt-6 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
          >
            Ver el caso: de US$493 a US$14.000/mes
            <ArrowRight size={16} />
          </a>

          <p className="mt-8 text-base md:text-lg text-white font-medium">
            No es trabajar menos. Es que cada hora valga más.
          </p>
        </div>
      </header>

      {/* RECONOCIMIENTO */}
      <Section className="border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>El techo</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
            Trabajar más
            <br />
            <span className="text-cyan-400">ya no te hace crecer.</span>
          </h2>

          <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
            <p>
              Llevas años subiendo la apuesta: más clientes, más servicios, más horas. Y el negocio
              creció. Creció hasta el tamaño de tu agenda.
            </p>
            <p>
              Ese es el techo. No es falta de ganas: es que todo lo importante sigue pasando por ti.
            </p>
            <p>
              Y cuando alguien te sugiere delegar, contestas lo que contestamos todos:{' '}
              <strong className="text-white">"nadie lo hace tan bien como yo"</strong>. Puede que sea
              verdad. El problema es que, mientras sea verdad, el negocio no puede pasar de ti.
            </p>
            <p>
              La IA no cambia ese techo. Si la conectas a un negocio que depende de ti, solo consigues
              que dependa de ti más rápido.
            </p>
            <p>
              Lo que lo cambia es otra cosa: sacar tu criterio de tu cabeza y convertirlo en una
              estructura que otros puedan ejecutar.
            </p>
            <p className="text-base text-gray-500">
              (Si todavía no has empezado, estás en el mejor punto: no tienes ningún desastre que
              desmontar.)
            </p>
          </div>

          <p className="mt-9 text-xl md:text-2xl font-bold text-white leading-snug">
            No te falta ambición. Te falta una{' '}
            <span className="text-cyan-400">estructura que la aguante</span>.
          </p>
        </div>
      </Section>

      {/* TU MAÑANA */}
      <Section className="bg-slate-900 border-y border-white/5">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <Eyebrow>Tu mañana</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Tres cosas requieren tu criterio.
            <br />
            <span className="text-cyan-400">El resto ya está hecho.</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 bg-slate-950/60 p-6 md:p-8">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
            <span>Hoy · 08:00</span>
            <span className="text-cyan-400">3 pendientes</span>
          </div>

          <div className="space-y-3">
            {[
              { t: 'Propuesta para Olivia Ficticio', s: 'Visa de cónyuge · US$650' },
              { t: 'Documento de Carla Muestra', s: 'Pasaporte revisado por la IA · 2 dudas' },
              { t: 'Acta de la reunión de ayer', s: 'Sergio Ejemplo · lista para enviar' },
            ].map((item) => (
              <div
                key={item.t}
                className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between p-4 rounded-xl border border-white/10 bg-slate-900/60"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{item.t}</p>
                  <p className="text-xs text-gray-500">{item.s}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    Aprobar
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-white/5 text-gray-400 border border-white/10">
                    Rechazar
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-white/5 text-gray-400 border border-white/10">
                    Feedback
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 pt-5 border-t border-white/10 text-sm text-gray-400 text-center">
            No abres el correo para saber qué pasa. Abres una tarjeta que ya viene decidida.
          </p>
        </div>
      </Section>

      {/* CASO */}
      <Section id="caso" className="bg-slate-900 border-y border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Caso real de una Frontier Firm</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              De US$493 al mes a US$14.000.
              <br />
              <span className="text-cyan-400">Empezó sola, sin equipo y sin oficina.</span>
            </h2>
            <div className="space-y-5 text-gray-300 leading-relaxed">
              <p>
                Camila Ocampo es abogada de inmigración. Montó Colombian Passport, su propio despacho,
                y en octubre de 2024 cada caso era artesanal: documentos por correo, propuestas
                reescritas, precios decididos bajo presión y todo el conocimiento en su cabeza.
              </p>
              <p>
                Durante los primeros meses <strong className="text-white">no tocamos la IA</strong>.
                Se ordenó el negocio: una base de datos como fuente única de verdad, carpetas,
                scripts de correo, respuestas tipo, catálogo, plantillas y flujos.
              </p>
              <p>
                Después construimos <strong className="text-white">SOFI</strong>, el sistema que
                cubre la cadena completa del caso. Y solo al final llegó la IA: agentes de SEO, de
                SEM, un copiloto y un agente de correo. Ninguno en el centro.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-slate-900 overflow-hidden shadow-2xl">
              <div className="h-9 bg-slate-950 border-b border-white/5 flex items-center gap-2 px-4">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                <span className="ml-3 px-3 py-1 rounded-md bg-slate-900 border border-white/5 text-[10px] text-gray-500">
                  colombianpassport.com
                </span>
              </div>
              <img
                src="/colombianpassport-home.jpg"
                alt="Web de Colombian Passport, el despacho del caso"
                className="w-full"
              />
            </div>

            <div className="absolute -top-4 -right-3 md:-right-5 px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 shadow-xl">
              <span className="block text-lg font-bold leading-none">28x</span>
              <span className="block text-[10px] font-bold uppercase tracking-wider">
                facturación
              </span>
            </div>

            <div className="hidden sm:block absolute -bottom-14 -left-4 md:-left-10 max-w-[250px] p-4 rounded-xl bg-slate-950 border border-cyan-500/25 shadow-2xl">
              <Quote size={16} className="text-cyan-400/70 mb-2" />
              <p className="text-xs text-gray-300 leading-relaxed">
                “Pensaba resolverlo con ChatGPT y me rechazaron. Con Camila lo conseguí.”
              </p>
              <p className="text-[10px] text-gray-500 mt-2">Robin Criel · Reseña de Google</p>
            </div>

            <div className="hidden sm:block absolute -bottom-6 right-2 md:-right-4 px-4 py-3 rounded-xl bg-slate-950 border border-white/10 shadow-2xl text-center">
              <div className="text-amber-400 text-sm tracking-[0.15em]">★★★★★</div>
              <p className="text-[10px] text-gray-400 mt-1">5,0 · +100 reseñas en Google</p>
            </div>
          </div>
        </div>

        <div className="mt-20 rounded-2xl border border-white/10 bg-slate-950/60 overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            <Stat value="28x" label="Facturación" sub="US$493 → US$14.000/mes" />
            <Stat value="US$159.284" label="En 24 meses" sub="633 pedidos" />
            <Stat value="+137%" label="Interanual" sub="ene–sep 2026 vs. 2025" />
            <Stat value="64" label="Casos/persona" sub="antes 18 al mes" />
          </div>
          <div className="px-5 py-4 border-t border-white/10 text-center text-sm text-gray-400">
            Detrás de estos números: <strong className="text-white">90 automatizaciones</strong>,{' '}
            <strong className="text-white">3× capacidad operativa</strong> y{' '}
            <strong className="text-white">5,0 en Google</strong>.
          </div>
          <div className="p-5 border-t border-white/10">
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-1" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Sí, es mi mujer. Por eso pongo los números y el sistema a la vista: para que lo
                juzgues tú, no mi apellido.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CATEGORÍA */}
      <Section id="categoria" className="border-t border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>La categoría</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Una Frontier Firm:
              <br />
              <span className="text-cyan-400">la diriges tú, la opera el sistema.</span>
            </h2>
            <p className="text-xl text-white font-medium leading-snug mb-6">
              En Silicon Valley lo llaman <em>human-led, AI-operated</em>. En la práctica son cuatro
              cosas, y van en este orden.
            </p>
            <p className="text-gray-300 leading-relaxed">
              El activo que las hace posibles es el{' '}
              <strong className="text-white">cerebro de tu empresa</strong>: tu criterio, tus reglas y
              tu experiencia, escritos y conectados, para que personas y agentes lean de ahí antes de
              actuar.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                n: '01',
                t: 'El sistema ordena',
                d: 'Clientes, servicios y todo lo que pasa en cada uno, en una sola base de datos. Nada vive en un Excel ni en la cabeza de nadie.',
              },
              {
                n: '02',
                t: 'La IA piensa',
                d: 'Prepara actas, propuestas y documentos con tu criterio. Lee y audita lo que envía el cliente. No improvisa: solo usa lo que tú le has enseñado.',
              },
              {
                n: '03',
                t: 'Las reglas ejecutan',
                d: 'Si un cliente paga, la factura sale. Si un trámite se retrasa, salta la alerta. Si hay que pedir cita al Estado, se pide. Sin que nadie lo recuerde.',
              },
              {
                n: '04',
                t: 'Tú decides',
                d: 'Cada mañana ves lo que requiere tu atención y nada más. El resto ya está hecho.',
              },
            ].map((item) => (
              <div
                key={item.n}
                className="flex items-start gap-5 p-5 rounded-xl border border-white/10 bg-slate-900/50"
              >
                <span className="text-sm font-bold tracking-widest text-cyan-400 shrink-0 pt-1">
                  {item.n}
                </span>
                <div>
                  <h4 className="font-bold text-white text-base mb-1">{item.t}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 max-w-3xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-white font-medium leading-snug">
            Llega el cliente que llevabas meses buscando y, en lugar de celebrarlo, te entra el
            vértigo: ¿de dónde saco horas para atenderlo?
          </p>
          <p className="mt-4 text-gray-400 leading-relaxed">
            En una Frontier Firm ese vértigo desaparece. El cliente entra y el sistema ya sabe qué
            hacer con él.
          </p>
          <p className="mt-6 text-xl md:text-2xl text-white font-semibold leading-snug">
            Dejas de calcular si te da la vida. Por fin tienes espacio para crecer.
          </p>
        </div>
      </Section>

      {/* MÉTODO */}
      <Section id="metodo">
        <div className="text-center mb-14">
          <Eyebrow>Cómo se construye</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
            Método Frontier Firm
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Construí el método y la tecnología que lo sostiene, para que el dueño y la IA se repartan
            el trabajo en vez de estorbarse. Tú aportas el criterio. La IA piensa. Las reglas
            ejecutan. El sistema lo hace repetible.
          </p>
          <p className="mt-5 text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Y se llama como lo que te llevas: <strong className="text-white">una Frontier Firm</strong>.
            Cuatro etapas, en este orden, sin saltarse ninguna.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              n: '1',
              icon: Compass,
              title: 'Diagnóstico',
              price: 'US$750',
              paras: [
                'Dos sesiones de 90 minutos para encontrar dónde está tu techo: qué decisiones pasan por ti, dónde se rompe el flujo y qué tiene que existir antes de tocar una sola herramienta.',
                'No es una reunión para que me cuentes tu negocio. Es para encontrar los tres o cuatro puntos que hoy te impiden crecer.',
              ],
              out: 'El documento con los cuellos de botella reales y el Diseño Sistémico necesario para resolverlos.',
              when: 'Siempre. Es la entrada. Gratis para los cinco primeros.',
            },
            {
              n: '2',
              icon: Database,
              title: 'Sistema',
              price: 'US$6.000',
              paras: [
                'El sistema ordena: clientes, servicios y todo lo que pasa en cada uno, en una sola base de datos. Procesos, criterios de decisión por rol y la tecnología que sostiene el orden.',
                'Seis a ocho semanas. No te entrego un PDF: el sistema queda funcionando y documentado, para que no dependa de mí.',
                'Si tu operación ya tiene un sistema que funciona, no lo tiramos. Ordenamos lo que ya tienes y lo conectamos. SOFI entra cuando el negocio vive en Excels, en WhatsApps y en la cabeza de tres personas.',
              ],
              out: 'El sistema documentado y funcionando.',
              when: 'Después del Diagnóstico. Es donde se construye el orden.',
            },
            {
              n: '3',
              icon: BrainCircuit,
              title: 'IA',
              price: 'US$4.500',
              paras: [
                'La IA piensa con tu criterio y las reglas ejecutan. El cerebro de tu empresa se entrena con tus reglas, tus excepciones y tu forma de decidir; las automatizaciones actúan cuando algo pasa.',
                'Nunca antes que la etapa 2. Sin criterio escrito, el agente improvisa, y un agente que improvisa es un becario brillante sin memoria.',
              ],
              out: 'Agentes, skills y automatizaciones funcionando, con sus system prompts, una biblioteca de prompts por rol y la documentación para que cualquiera del equipo los use sin ti.',
              when: 'Después de Sistema. Si alguien te la vende suelta, está repitiendo el error que te trajo aquí.',
            },
            {
              n: '4',
              icon: TrendingUp,
              title: 'Crecimiento',
              price: 'desde US$900/mes',
              paras: [
                'Tú decides hacia dónde. Web, SEO, SEM, social ads y formación, con el sistema ya sosteniendo la operación.',
                'No forma parte del método: lo acelera. Y se puede comprar suelto, pero nunca antes de tiempo.',
              ],
              out: 'Más clientes sin más caos.',
              when: 'Opcional. Solo cuando el sistema sostiene el volumen.',
            },
          ].map((e) => (
            <div
              key={e.title}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-7 md:p-9"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                <div className="md:w-60 shrink-0">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-cyan-400">
                      <e.icon size={20} />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                      Etapa {e.n}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{e.title}</h3>
                  <div className="text-cyan-400 font-bold mt-1">{e.price}</div>
                </div>
                <div className="flex-1">
                  <div className="space-y-3 text-gray-300 leading-relaxed">
                    {e.paras.map((t) => (
                      <p key={t} className="text-[15px]">
                        {t}
                      </p>
                    ))}
                  </div>
                  <div className="mt-5 pt-5 border-t border-white/10 grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                        Entregable
                      </div>
                      <p className="text-gray-300 leading-relaxed">{e.out}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                        Cuándo
                      </div>
                      <p className="text-gray-300 leading-relaxed">{e.when}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SOFI */}
      <Section id="sofi">
        <div className="max-w-3xl mb-12">
          <Eyebrow>El caso, por dentro</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
            Así funciona por dentro el negocio de Camila
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-6">
            Esto es SOFI, el sistema que construimos dentro de Colombian Passport. No es un CRM: es
            el sitio donde el negocio dejó de depender de la memoria de Camila. Los leads se
            contestan, los clientes se crean con sus datos, los briefs, las actas y el As-is de cada
            servicio se escriben en segundos, las facturas salen solas y cada servicio avanza con su
            flujo. La IA hace lo repetible. Ella hace lo que no se puede repetir.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            En su caso, todo vivía en Excels, en WhatsApps y en su cabeza. Por eso se construyó. En el
            tuyo, si ya hay un sistema que funciona —un CRM, un ERP, una herramienta de tu sector—, no
            lo tiramos: ordenamos lo que tienes y lo conectamos.
          </p>

          <div className="mt-8 pl-5 border-l-2 border-cyan-500/50">
            <p className="text-lg md:text-xl text-white font-medium leading-snug">
              «No soy un chatbot al que le hacen preguntas sueltas. Soy el sistema operativo de esta
              firma.»
            </p>
            <p className="text-xs text-gray-500 mt-2">SOFI · el sistema de Colombian Passport</p>
          </div>
        </div>

        <div className="mb-14 rounded-2xl border border-white/10 bg-slate-900/40 p-6 md:p-8">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">
            El orden primero
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-2 mb-3">
            Antes de configurar SOFI, rediseñamos cómo funcionaba el negocio de Camila.
          </h3>
          <p className="text-gray-400 leading-relaxed max-w-3xl">
            Cómo entraba un cliente, quién decidía qué, dónde vivía cada dato y qué pasaba cuando
            alguien faltaba. Eso no lo resuelve un software: lo resuelve una decisión. SOFI es donde
            esa decisión se quedó.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 mt-8">
            {['Entra', 'Acta', 'Propuesta', 'Pago', 'Servicio', 'Entregables', 'Fidelización'].map((t, i) => (
              <div
                key={t}
                className="relative rounded-xl border border-white/10 bg-slate-950/60 p-4 text-center"
              >
                <span className="text-[10px] text-gray-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-bold text-white mt-1">{t}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-5 leading-relaxed max-w-3xl">
            Cada paso define qué se hace, cómo se hace, quién lo hace y qué debe estar resuelto antes
            de pasar al siguiente. Todo con el criterio del experto. Ese es el material que después
            usa la IA.
          </p>
        </div>

        <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mb-8">
          Estos son los siete momentos del negocio de Camila, tal como quedaron dentro del sistema.
        </p>

        <div className="space-y-16 mb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">01</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">Los leads se contestan solos.</h3>
              <p className="text-gray-400 leading-relaxed">
                El WhatsApp entra en una bandeja con clientes, leads y bot. La IA responde con tu
                información: tus servicios, tus precios, tus criterios. Cuando hace falta criterio,
                te lo pasa a ti.
              </p>
            </div>
            <SofiShot
              src="/sofi-whatsapp.jpg?v=4"
              alt="Bandeja de WhatsApp de SOFI con leads y clientes"
              url="whatsapp"
              badge="Contesta solo"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <SofiShot
              src="/sofi2-propuesta-header.png"
              alt="Propuesta de SOFI preparada para Olivia Ficticio"
              url="propuestas"
              badge="Cinco segundos"
              className="lg:order-1"
            />
            <div className="lg:order-2">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">02</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                La propuesta se escribe en cinco segundos.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Eliges el servicio y la IA arma la propuesta: precio congelado, hitos de pago y
                alcance. El cliente firma y paga online. El servicio se activa con el pago, no con
                la firma.
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">03</span>
            <h3 className="text-2xl font-bold text-white mt-2 mb-3">Nada avanza de memoria.</h3>
            <p className="text-gray-400 leading-relaxed max-w-3xl mb-6">
              Cada servicio entra con su flujo, lo que necesita al empezar y lo que debe entregar al
              final. El tablero dice en qué etapa está, qué falta y cuántos días lleva de retraso. Lo
              que se va a romper se ve antes de que se rompa.
            </p>
            <SofiShot
              src="/sofi2-workflow.png"
              alt="Tablero de etapas del workflow Colombian Visas"
              url="workflows"
              badge="Todo en su etapa"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">04</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                Todo lo que envía el cliente lo revisa la IA.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                El portal pide los documentos de ese servicio, no una lista genérica. La IA los lee,
                cruza datos y marca lo que no cuadra. El abogado aprueba o rechaza: nada se radica
                sin revisión.
              </p>
            </div>
            <SofiShot
              src="/sofi2-caso.png"
              alt="Servicio con los documentos pendientes y aprobados por la IA"
              url="expediente"
              badge="Con su criterio"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <SofiShot
              src="/sofi2-copilot.png"
              alt="Copiloto de SOFI redactando un seguimiento"
              url="copiloto"
              badge="Escribe solo"
              className="lg:order-1"
            />
            <div className="lg:order-2">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">05</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                El seguimiento no depende de nadie.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Cuando una propuesta lleva 64 días sin firmar, el copiloto escribe el seguimiento y
                explica por qué. Tú lo editas o lo envías tal cual. La IA propone; el criterio sigue
                siendo tuyo.
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">06</span>
            <h3 className="text-2xl font-bold text-white mt-2 mb-3">El día empieza resuelto.</h3>
            <p className="text-gray-400 leading-relaxed max-w-3xl mb-6">
              Tareas del día, servicios desviados, documentos pendientes y acciones del copiloto en una
              sola pantalla. No hay que decidir por dónde empezar: ya está decidido.
            </p>
            <SofiShot
              src="/sofi2-dashboard.png"
              alt="Panel del día en SOFI con tareas, desviaciones y seguimientos"
              url="panel del día"
              badge="Todo resuelto"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <SofiShot
              src="/sofi2-agente.png"
              alt="Memoria del agente con el perfil de voz y los criterios aprobados"
              url="memory"
              badge="Aprobado por ella"
              className="lg:order-1"
            />
            <div className="lg:order-2">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">07</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                La IA no adivina cómo hablas. Lo tiene aprobado.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Su perfil de voz, sus criterios y sus ejemplos están versionados y aprobados por ella.
                El agente solo usa conocimiento aprobado: nada entra sin su visto bueno.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Y además
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-3">
              SOFI también le ayuda a Camila con esto.
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                img: '/sofi2-cliente.png',
                alt: 'Ficha de cliente con sus datos, su facturación y sus casos',
                t: 'SOFI le crea el cliente',
                d: 'Sus datos entran una vez y ya están en la ficha, en la propuesta y en la factura.',
              },
              {
                img: '/sofi2-propuesta-firmar.png',
                alt: 'Pantalla de firma digital de la propuesta comercial',
                t: 'SOFI le cierra la propuesta',
                d: 'El cliente firma y paga en la misma pantalla, sin correos de ida y vuelta.',
              },
              {
                img: '/sofi2-factura.png',
                alt: 'Factura con honorarios y tasas oficiales separadas',
                t: 'SOFI le emite la factura',
                d: 'Con los honorarios y las tasas oficiales separadas. Cuando el cliente paga, la factura ya está emitida.',
              },
              {
                img: '/sofi2-automatizaciones.png',
                alt: 'Reglas de automatización por etapa del workflow',
                t: 'SOFI le reparte el trabajo',
                d: 'Cuando un servicio cambia de etapa, la tarea aparece asignada a quien toca. Sin que nadie la cree.',
              },
            ].map((item) => (
              <figure
                key={item.t}
                className="rounded-2xl border border-white/10 bg-slate-900/40 overflow-hidden"
              >
                <Zoom src={item.img} alt={item.alt}>
                  <div className="bg-white">
                    <img src={item.img} alt={item.alt} className="w-full" loading="lazy" />
                  </div>
                </Zoom>
                <figcaption className="p-5">
                  <h4 className="font-bold text-white mb-1">{item.t}</h4>
                  <p className="text-sm text-gray-400">{item.d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-6 md:p-8">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">
            La siguiente puerta
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-3">
            El comprador agéntico no pasa por un lead.
          </h3>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            El agente de un cliente consulta tu catálogo, verifica precios, plazos y condiciones por
            MCP, y decide. No hay nurturing: hay verificación. SOFI ya ofrece un MCP para vender tus
            servicios a Claude, Muse, Dot, Gemini y Hermes.
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-6 text-xs font-semibold">
            {['Agente comprador', 'MCP', 'SOFI', 'Servicio contratado'].map((t, i) => (
              <React.Fragment key={t}>
                <span className="px-3 py-1.5 rounded-full border border-white/15 bg-slate-950/60 text-gray-300">
                  {t}
                </span>
                {i < 3 && <span className="text-cyan-400">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <p className="text-center text-white text-lg md:text-xl font-medium mt-14 max-w-2xl mx-auto leading-relaxed">
          Eso es un negocio predecible: la IA escribe, revisa y persigue.
          <br className="hidden md:block" />
          <span className="text-cyan-400">Tú te dedicas a hacerlo crecer.</span>
        </p>
      </Section>

      {/* QUIÉN SOY */}
      <Section className="border-t border-white/5">
        <div className="grid lg:grid-cols-[1fr,320px] gap-10 lg:gap-14 items-center">
          <div className="max-w-2xl">
            <Eyebrow>Quién soy</Eyebrow>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-snug">
              No soy un consultor que aprendió tecnología.
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Empecé en 2003 fundando una empresa de software en Colombia. Pasé por el Estado, dirigí
              áreas comerciales, abrí mercados para multinacionales y llegué a dirigir la región
              Andina de un grupo de comunicación, con la cuenta de PepsiCo Foods en tres países.
            </p>
            <p className="text-gray-400 leading-relaxed mb-7">
              En 2024 lo dejé para construir el sistema de Colombian Passport. Ahí confirmé lo que
              ahora vendo.
            </p>
            <Link
              to="/quien-soy"
              className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
            >
              Leer la historia completa <ArrowRight size={18} />
            </Link>
          </div>
          <figure className="w-full max-w-[320px] mx-auto lg:mx-0">
            <img
              src="/alejo-retrato.jpg"
              alt="Alejandro Moreno"
              className="w-full rounded-2xl border border-white/10"
              loading="lazy"
            />
          </figure>
        </div>
      </Section>

      {/* TEST */}
      <Section id="test" className="bg-slate-900 border-y border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Empieza aquí</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Tu negocio funciona sin ti?
            </h2>
            <p className="text-gray-300 leading-relaxed mb-5">
              12 afirmaciones. 2 minutos. Te decimos cuánto depende tu negocio de ti. Sin registro,
              sin llamada obligatoria.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Al terminar verás tu puntuación sobre 24 y qué significa. Si sales alto, te diré
              exactamente qué haría yo. Si sales bajo, te diré que no me necesitas para ordenar.
            </p>
            <div className="space-y-3">
              {[
                ['0–7', 'Operación estructurada'],
                ['8–15', 'Autoempleo sofisticado'],
                ['16–24', 'Alerta de cuello de botella'],
              ].map(([range, title]) => (
                <div key={range} className="flex items-center gap-4 text-sm">
                  <span className="w-14 text-right font-bold text-cyan-400">{range}</span>
                  <span className="text-gray-400">{title}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-gray-500">
              Sin registro. Al terminar puedes enviarte el resultado por WhatsApp y te digo qué
              haría yo.
            </p>
          </div>

          <TestDespacho />
        </div>
      </Section>

      {/* OFERTA */}
      <Section id="oferta">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <Eyebrow>La entrada</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Cinco Diagnósticos
            <br />
            <span className="text-cyan-400">gratuitos.</span>
          </h2>
          <p className="text-gray-400">
            Estoy construyendo los primeros casos de Negocios Predecibles.
          </p>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl border border-cyan-500/25 bg-slate-900/60 p-8">
          <p className="text-gray-300 leading-relaxed mb-6">
            A los cinco primeros negocios les hago el Diagnóstico sin coste: dos sesiones de 90
            minutos y un documento con los cuellos de botella de tu negocio y el Diseño Sistémico
            necesario para resolverlos. A cambio, te pido que me dejes documentar el resultado como
            caso.
          </p>

          <ul className="space-y-3">
            {[
              'Dos sesiones de 90 minutos',
              'Mapa del negocio: flujo de valor, decisiones y datos',
              'El documento con los cuellos de botella y el Diseño Sistémico para resolverlos',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-gray-300">
                <CheckCircle2 size={18} className="text-cyan-500 shrink-0 mt-0.5" />
                <span className="text-sm">{t}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 pt-5 border-t border-white/10 text-sm text-gray-500">
            Después de los cinco, el Diagnóstico vuelve a US$750 y se descuenta al 100% si sigues con
            Sistema.
          </p>

          <div className="mt-6 p-5 rounded-xl border border-white/10 bg-slate-950/60">
            <p className="text-sm text-gray-300 leading-relaxed">
              <strong className="text-white">Lo que no prometo:</strong> que tu negocio crezca todos
              los meses. Nadie honesto puede prometer eso. Prometo que deje de depender de ti para
              funcionar.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/agenda"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
            >
              Reservar 30 minutos <ArrowRight size={20} />
            </Link>
            <p className="mt-4 text-xs text-gray-500 max-w-xl mx-auto">
              Es una llamada de 30 minutos. No te vendo nada: veo si encajas para uno de los cinco
              Diagnósticos.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Preguntas</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Lo que suelen preguntar</h2>
          <div>
            {[
              {
                q: '¿Y no me lo monto yo con OpenClaw o similar?',
                a: 'Puedes, y hay gente a la que le funciona. Pero el problema nunca fue la herramienta: si no hay criterio escrito, el agente improvisa igual. Lo único que cambia es que el mantenimiento lo pagas con tu tiempo en vez de con dinero. Si te gusta ese trabajo, es una opción honesta. Yo vengo a que no tengas que hacerlo.',
              },
              {
                q: '¿Esto es otra consultoría de IA?',
                a: 'No. Es una consultoría de negocio que usa tecnología, y que solo pone IA cuando el negocio ya está ordenado.',
              },
              {
                q: '¿Tengo que saber de IA?',
                a: 'Al contrario. Cuanto menos tengas que saber, mejor señal es de que el sistema está bien construido.',
              },
              {
                q: '¿Cuánto tiempo me va a llevar a mí?',
                a: 'Dos sesiones de diagnóstico y unas cuatro horas repartidas durante el proyecto. El resto lo hago yo.',
              },
              {
                q: '¿Qué pasa después de Sistema?',
                a: 'Dos caminos: implantar SOFI si tu operación lo necesita, o entrenar la IA a fondo para análisis, estrategia y planificación.',
              },
              {
                q: '¿Trabajas en remoto?',
                a: 'Sí. Trabajo en remoto con clientes de cualquier país. Todo en español.',
              },
            ].map((f) => (
              <Faq key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </Section>

      {/* CTA FINAL */}
      <Section className="relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-cyan-500/5 blur-3xl -z-10" />
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Si tu negocio se para cuando tú no estás, el problema no es la IA
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Es el orden. Y el orden tiene fecha de inicio.
          </p>
          <PrimaryCTA
            href="#test"
            onClick={(e) => scrollToSection(e, 'test')}
            label="Hacer el test (2 minutos)"
            dark
          />
          <p className="mt-6 text-sm text-gray-500">
            12 afirmaciones. Resultado inmediato. Si no encajas, te lo digo en la primera llamada.
          </p>
        </div>
      </Section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
