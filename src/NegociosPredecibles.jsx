import React, { useState } from 'react';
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
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20hacer%20el%20test%20%22%C2%BFTu%20despacho%20funciona%20sin%20ti%3F%22';

const DIAGNOSTIC_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico%20de%20Orden';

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

const SofiShot = ({ src, alt, url, badge, className = '' }) => (
  <figure className={`relative ${className}`}>
    <div className="rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-white">
      <div className="h-8 bg-slate-950 border-b border-white/5 flex items-center gap-2 px-4">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/40" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
        <span className="ml-3 px-3 py-1 rounded-md bg-slate-900 border border-white/5 text-[10px] text-gray-500">
          {url}
        </span>
      </div>
      <img src={src} alt={alt} className="w-full" />
    </div>
    {badge && (
      <div className="absolute -top-3 right-3 px-3 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold shadow-lg">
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
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* NAV */}
      <Nav />

      <header className="relative pt-40 pb-20 md:pt-52 md:pb-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-5xl text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-medium tracking-wide uppercase text-cyan-400">
              Para despachos y firmas de servicios profesionales
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.05]">
            Negocios que
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              funcionan sin ti.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 font-medium mb-6">
            Sin ti en la operación. Contigo en la dirección.
          </p>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Diseño el sistema que hace que tu empresa deje de depender de tu memoria, tu presencia
            y tu humor. Y después pongo la IA donde de verdad sirve: a pensar y a ejecutar, con tus
            criterios dentro.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <PrimaryCTA
              href="#test"
              onClick={(e) => scrollToSection(e, 'test')}
              label="Hacer el test (1 minuto)"
            />
            <Link
              to="/agenda"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 hover:border-cyan-500/50 text-white font-bold transition-all"
            >
              Reservar 30 min
            </Link>
          </div>

          <a
            href="#caso"
            onClick={(e) => scrollToSection(e, 'caso')}
            className="inline-flex items-center gap-2 mt-6 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
          >
            Ver el caso: de US$493 a US$14.000/mes
            <ArrowRight size={16} />
          </a>

          <p className="mt-8 text-sm text-gray-500">
            El sistema ordena. La IA piensa y ejecuta. Tú decides.
          </p>
        </div>
      </header>

      {/* RECONOCIMIENTO */}
      <Section className="border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Antes de nada</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Casi nadie lo dice en voz alta.
          </h2>

          <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
            <p>
              Te quejas de que tu equipo no resuelve nada y de que trabajas doce horas al día. Pero
              en el fondo, si no pasa todo por tus manos, sientes que pierdes el control.
            </p>
            <p>
              Haz esta prueba mental: mañana te roban el móvil y pasas quince días sin abrir WhatsApp
              ni el correo. Las ventas se frenan. Las entregas se atrasan. Los clientes empiezan a
              reclamar.
            </p>
            <p>
              Eso no es dirigir un negocio. Es ser el cuello de botella de tu propia operación.
            </p>
            <p>
              Y cuando alguien saca el tema de la IA, asientes, dices que lo estás mirando, y
              cambias de conversación.
            </p>
            <p>Porque dentro se queda una pregunta que no le has hecho a nadie:</p>
          </div>

          <p className="my-9 pl-5 border-l-2 border-cyan-500/50 text-xl md:text-2xl text-white font-semibold leading-snug">
            ¿Y si el problema es mi negocio?
          </p>

          <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
            <p>No. O no del todo.</p>
            <p>
              Y si lo intentaste —con una agencia, con Claude o con OpenClaw—, la IA falló. No te lo
              estás inventando. Pero no porque fuera mala, ni porque tu negocio lo sea.
            </p>
            <p>
              Le pediste que pensara como tú sin haberle escrito nunca cómo piensas. No le faltaba
              inteligencia. Le faltaba contexto.
            </p>
            <p>Y el contexto no lo da un prompt: lo da un negocio ordenado.</p>
            <p>
              Si todavía no has empezado, estás en el mejor punto: no tienes nada que desmontar.
            </p>
          </div>

          <div className="mt-9">
            <p className="text-xl md:text-2xl font-bold text-white leading-snug">
              No te faltaba IA. Te falta un{' '}
              <span className="text-cyan-400">negocio predecible</span>.
            </p>
            <a
              href="#categoria"
              onClick={(e) => scrollToSection(e, 'categoria')}
              className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Qué es un negocio predecible <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </Section>

      {/* CATEGORÍA */}
      <Section id="categoria" className="border-t border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>La categoría</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Un Negocio Predecible produce
              <br />
              <span className="text-cyan-400">el mismo resultado sin importar quién esté delante.</span>
            </h2>
            <div className="space-y-5 text-gray-300 leading-relaxed">
              <p>
                No es un negocio que "va bien". Es un negocio que <strong className="text-white">no
                se rompe</strong> cuando tú no estás, cuando entra alguien nuevo o cuando llega un
                mes complicado.
              </p>
              <p>
                La mayoría de empresas pequeñas no son empresas: son el trabajo de una persona con
                clientes alrededor. Funcionan por memoria, por costumbre y por presencia. Y eso
                tiene un techo muy bajo.
              </p>
              <p>
                La IA no cambia ese techo. Lo único que hace es <strong className="text-white">llegar
                antes</strong> al techo.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: FileText,
                t: 'El proceso está escrito',
                d: 'Cada caso del mismo tipo se ejecuta igual. No depende de quién lo lleve ni del día que tenga.',
              },
              {
                icon: Database,
                t: 'Los datos están en un solo sitio',
                d: 'Una única fuente de verdad. No hay tres Excels, dos WhatsApps y una carpeta en Drive.',
              },
              {
                icon: Users,
                t: 'Cada rol sabe qué decide',
                d: 'El equipo no te consulta todo. Sabe hasta dónde llega y cuándo tiene que escalar.',
              },
              {
                icon: Clock,
                t: 'El negocio no depende de tus horas',
                d: 'Puedes estar una semana fuera y nada se para. Eso es un negocio; lo demás es un empleo.',
              },
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-slate-900/50"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-white/5 flex items-center justify-center text-cyan-400 shrink-0">
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">{item.t}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ENEMIGO */}
      <Section className="bg-slate-900 border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>El error de todos</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Creíste que la IA bastaba para tener un negocio predecible.
          </h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>
              Y empezaste por ella. Da igual quién te la montara: una agencia, un domingo con un
              vídeo de YouTube o tú a las once de la noche. El orden fue el mismo: primero la
              herramienta.
            </p>
            <p>
              Y una herramienta sin criterio no acelera el negocio. Acelera lo que ya hacías.
            </p>
            <p>
              La IA no sabe qué decides tú y qué decide un comercial. No sabe qué es un cliente
              bueno, qué margen necesitas ni qué no se puede tocar. Nadie se lo escribió.
            </p>
            <p>
              Así que hace lo que haría cualquier empleado brillante sin contexto:{' '}
              <strong className="text-white">improvisa</strong>. Y una empresa no puede improvisar.
            </p>
            <p>
              El problema nunca fue la IA. Fue que llegó{' '}
              <strong className="text-white">antes que el orden</strong>.
            </p>
          </div>

          <div className="mt-10 p-8 rounded-2xl bg-slate-950 border border-cyan-500/20">
            <p className="text-xl md:text-2xl text-white font-semibold leading-snug">
              La IA, sola, no hace predecible tu negocio.
              <br />
              <span className="text-cyan-400">
                Primero se construye el negocio predecible. Después, la IA lo potencia y lo acelera.
              </span>
            </p>
          </div>
        </div>
      </Section>

      {/* MÉTODO */}
      <Section id="metodo">
        <div className="text-center mb-14">
          <Eyebrow>Cómo se construye</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
            Método del Negocio Predecible
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Por eso lo construí: para que el dueño y la IA se repartan el trabajo en vez de
            estorbarse. Tú aportas el criterio. El sistema lo ejecuta.
          </p>
          <p className="mt-5 text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Y se llama como lo que te llevas: <strong className="text-white">un negocio predecible</strong>.
            Cuatro etapas, en este orden, sin saltarse ninguna.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Layer
            number="1"
            icon={Compass}
            title="Diagnóstico"
            subtitle="El mapa del negocio · 750 €"
            body="Dos sesiones de 90 minutos y un mapa escrito de tu negocio: cómo entra el dinero, quién decide qué, dónde se rompe el flujo y qué tiene que existir antes de tocar una sola herramienta de IA."
            note="Entregable: el mapa. Un documento de 6–8 páginas con prioridades a 90 días."
          />
          <Layer
            number="2"
            icon={Database}
            title="Sistema"
            subtitle="Orden + tecnología a medida · 6.000 €"
            body="Procesos, criterios de decisión, datos y roles. Y la tecnología que sostiene ese orden: paneles, formularios, base de datos, flujos. Todo lo que se puede resolver con una regla, se resuelve con una regla."
            note="Entregable: el sistema documentado y funcionando. Aquí entra SOFI si la operación lo necesita."
          />
          <Layer
            number="3"
            icon={BrainCircuit}
            title="IA"
            subtitle="Los agentes entrenados · 4.500 €"
            body="Contexto, criterios, límites y evaluación. La IA entra donde aporta de verdad: analizar, investigar, redactar, planificar y ejecutar. La decisión crítica sigue siendo tuya."
            note="Entregable: tu negocio predecible, con la IA dentro. No se vende suelta: sin la anterior, repite el error que te trajo aquí."
          />
          <Layer
            number="4"
            icon={TrendingUp}
            title="Crecimiento"
            subtitle="Opcional · desde 900 €/mes"
            body="Web, SEO, SEM y estrategia, cuando el negocio ya funciona sin ti. Aquí sí hay algo que escalar, porque el sistema sostiene el volumen."
            note="No forma parte del método: acelera un negocio que ya es predecible."
          />
        </div>
      </Section>

      {/* CASO */}
      <Section id="caso" className="bg-slate-900 border-y border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Caso real</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              De US$493 al mes a US$14.000.
              <br />
              <span className="text-cyan-400">Empezó sola, sin equipo y sin oficina.</span>
            </h2>
            <div className="space-y-5 text-gray-300 leading-relaxed">
              <p>
                En octubre de 2024 cada caso era artesanal: documentos por correo, propuestas
                reescritas, precios decididos bajo presión y todo el conocimiento en la cabeza de una
                persona.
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
            <div className="mt-8 p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
              <p className="text-sm text-cyan-200 leading-relaxed">
                <strong>El cambio que casi nadie mide:</strong> hoy hay una abogada en la dirección y
                el servicio al cliente, y otra en la operación, mientras la fundadora se dedica a
                alianzas y contenido. El negocio ya no la necesita dentro del día a día para
                funcionar.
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

      {/* QUIÉN SOY */}
      <Section className="border-t border-white/5">
        <div className="grid lg:grid-cols-[1fr,auto] gap-10 items-center">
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
            <p className="text-gray-400 leading-relaxed">
              En 2024 lo dejé para construir el sistema de Colombian Passport. Ahí confirmé lo que
              ahora vendo.
            </p>
          </div>
          <div>
            <Link
              to="/quien-soy"
              className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
            >
              Leer la historia completa <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </Section>

      {/* SOFI */}
      <Section id="sofi">
        <div className="max-w-3xl mb-12">
          <Eyebrow>Etapa 2 · Sistema</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
            SOFI: el software donde vive el orden
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            SOFI no es un CRM. Es el sitio donde el negocio deja de depender de la memoria de su
            fundador. Los leads se contestan, los clientes se crean con sus datos, las actas y las
            propuestas se escriben en segundos, las facturas salen solas y cada caso avanza con su
            flujo. La IA hace lo repetible. Tú haces lo que no se puede repetir.
          </p>
        </div>

        <div className="mb-14 rounded-2xl border border-white/10 bg-slate-900/40 p-6 md:p-8">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">
            Etapa 2 · Sistema
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-2 mb-3">
            Antes de configurar SOFI, rediseñamos cómo trabaja tu despacho.
          </h3>
          <p className="text-gray-400 leading-relaxed max-w-3xl">
            Cómo entra un cliente, quién decide qué, dónde vive cada dato y qué pasa cuando alguien
            falta. Eso no lo resuelve un software: lo resuelve una decisión. SOFI es donde esa
            decisión se queda.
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

          <div className="mt-6 pt-6 border-t border-white/10">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">
              Etapa 3 · IA
            </span>
            <p className="text-gray-400 leading-relaxed mt-2">
              Sobre ese orden, la IA contesta, revisa, escribe y persigue. No al revés.
            </p>
          </div>
        </div>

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
              src="/sofi-propuestas.jpg?v=3"
              alt="Propuestas en SOFI con precio y estado"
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
              Cada caso entra con su flujo, sus inputs y sus outputs. El tablero dice en qué etapa
              está, qué falta y cuántos días lleva de retraso. Lo que se va a romper se ve antes de
              que se rompa.
            </p>
            <SofiShot
              src="/sofi-kanban.jpg?v=3"
              alt="Tablero de etapas de SOFI"
              url="workflows"
              badge="Flujo, inputs, outputs"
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
              src="/sofi-caso.jpg?v=3"
              alt="Expediente y documentos aprobados en SOFI"
              url="expediente"
              badge="Con tu criterio"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <SofiShot
              src="/sofi-copilot.jpg?v=3"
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
              Tareas del día, casos desviados, documentos pendientes y acciones del copiloto en una
              sola pantalla. No hay que decidir por dónde empezar: ya está decidido.
            </p>
            <SofiShot
              src="/sofi-dia.jpg?v=3"
              alt="Panel del día en SOFI"
              url="panel del día"
              badge="Todo resuelto"
            />
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Y además
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-3">
              Lo que pasa antes de que lo veas.
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                img: '/sofi-clientes.jpg?v=5',
                t: 'El cliente se crea solo',
                d: 'Todos sus datos, sin volver a teclearlos.',
              },
              {
                img: '/sofi-acta.jpg?v=5',
                t: 'El acta se escribe en cinco segundos',
                d: 'La reunión se resume sola y se asigna al caso.',
              },
              {
                img: '/sofi-facturas.jpg?v=5',
                t: 'La factura sale sola',
                d: 'Cuando el cliente paga, la factura ya está emitida.',
              },
              {
                img: '/sofi-contenido.jpg?v=5',
                t: 'La IA escribe y te posiciona',
                d: 'Contenido propuesto, puntuado y aprobado antes de publicar.',
              },
            ].map((item) => (
              <figure
                key={item.t}
                className="rounded-2xl border border-white/10 bg-slate-900/40 overflow-hidden"
              >
                <div className="bg-white">
                  <img src={item.img} alt={item.t} className="w-full" />
                </div>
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
            MCP, y decide. No hay nurturing: hay verificación. SOFI ya guarda lo que ese agente
            necesita.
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

        <p className="text-center text-white text-lg md:text-xl font-medium mt-14 mb-10 max-w-2xl mx-auto leading-relaxed">
          Eso es un negocio predecible: la IA escribe, revisa y persigue.
          <br className="hidden md:block" />
          <span className="text-cyan-400">Tú te dedicas a hacerlo crecer.</span>
        </p>

        <div className="max-w-3xl mx-auto rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">
                Incluido en Sistema
              </h3>
              <div className="text-4xl font-bold text-white">6.000 €</div>
              <p className="text-xs text-gray-500 mt-2">
                La implantación de SOFI va dentro de la etapa Sistema.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">
                Soporte
              </h3>
              <div className="text-4xl font-bold text-white">500 €/mes</div>
              <p className="text-xs text-gray-500 mt-2">
                Alojamiento, soporte y cambios de configuración.
              </p>
            </div>
          </div>
          <p className="mt-6 pt-6 border-t border-white/10 text-sm text-gray-400">
            SOFI no se vende suelto. Se implanta cuando el negocio ya está ordenado. Si tu negocio ya
            lo está y solo necesitas el software, se cotiza aparte.
          </p>
        </div>
      </Section>

      {/* TEST */}
      <Section id="test" className="bg-slate-900 border-y border-white/5">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Empieza aquí</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Tu despacho funciona sin ti?
            </h2>
            <p className="text-gray-300 leading-relaxed mb-5">
              4 preguntas. 1 minuto. Te decimos en qué punto está tu negocio y qué lo frena
              exactamente. Sin registro, sin llamada obligatoria.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Al terminar verás tu puntuación sobre 8 y qué significa. Si sales bajo, te diré
              exactamente qué haría yo. Si sales alto, te diré que no me necesitas para ordenar.
            </p>
            <div className="space-y-3">
              {[
                ['0–2', 'El negocio eres tú'],
                ['3–4', 'Tienes un sistema a medias'],
                ['5–6', 'Ordenado, pero frágil'],
                ['7–8', 'Negocio predecible'],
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
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Eyebrow>La oferta</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Sistema</h2>
          <p className="text-gray-400">
            6–8 semanas. Lo hago yo, no un equipo.
          </p>
          <div className="mt-8 p-5 rounded-xl border border-white/10 bg-slate-950/60 text-left">
            <p className="text-white font-semibold leading-snug">
              Primero se ordena. Después se prepara para la IA. Después se acelera.
            </p>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              El camino completo: <strong className="text-white">Diagnóstico</strong> 750 € (gratis
              los cinco primeros) · <strong className="text-white">Sistema</strong> 6.000 € ·{' '}
              <strong className="text-white">IA</strong> 4.500 € ·{' '}
              <span className="whitespace-nowrap">
                <strong className="text-white">Crecimiento</strong> desde 900 €/mes
              </span>
              .
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl border border-cyan-500/25 bg-slate-900/60 overflow-hidden">
          <div className="p-8 border-b border-white/10 text-center">
            <div className="flex items-end justify-center gap-2">
              <span className="text-6xl font-bold text-white">6.000 €</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">50% al firmar · 50% a mitad del proyecto</p>
          </div>

          <div className="p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-5">
              Qué incluye
            </h3>
            <ul className="space-y-3">
              {[
                'Diagnóstico completo (si ya lo pagaste, se descuenta)',
                'Mapa del negocio: flujo de valor, decisiones, datos y cuellos de botella',
                'Rediseño de los procesos críticos y criterios de decisión por rol',
                'Tecnología a medida para sostener el orden (paneles, formularios, base de datos, flujos)',
                'IA básica entrenada con el contexto del negocio',
                'Documentación del sistema para que no dependa de mí',
                '30 días de soporte tras la entrega',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 size={18} className="text-cyan-500 shrink-0 mt-0.5" />
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-5 rounded-xl bg-slate-950 border border-white/10">
              <h4 className="text-sm font-bold text-white mb-3">Qué no incluye</h4>
              <p className="text-xs text-gray-500">
                Ejecución operativa diaria, gestión de anuncios o redes, ni un equipo de personas.
              </p>
            </div>

            <div className="mt-8 text-center">
              <PrimaryCTA href={DIAGNOSTIC_URL} label="Solicitar el Diagnóstico" />
              <p className="mt-4 text-xs text-gray-500 max-w-xl mx-auto">
                Los 5 primeros son gratuitos a cambio de dejarme documentar el resultado como caso.
                Después, 750 € descontables al 100%.
              </p>
              <Link
                to="/agenda"
                className="inline-flex items-center gap-2 mt-6 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
              >
                O reserva 30 minutos sin compromiso <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* GARANTÍA */}
      <Section className="bg-slate-900 border-y border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <Eyebrow>Mi única garantía</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
            Si en el diagnóstico veo que Sistema no te sirve, te lo digo y no te vendo nada.
          </h2>
          <p className="text-lg text-gray-400 mb-6">
            Prefiero pocos clientes bien hechos que muchos a medias.
          </p>
          <p className="text-sm text-gray-500 italic">
            No garantizo facturación: nadie honesto puede. Garantizo diagnóstico, criterio y que el
            sistema quede documentado y sea tuyo.
          </p>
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
            label="Hacer el test (1 minuto)"
            dark
          />
          <p className="mt-6 text-sm text-gray-500">
            4 preguntas. Resultado inmediato. Si no encajas, te lo digo en la primera llamada.
          </p>
        </div>
      </Section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
