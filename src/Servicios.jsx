import React from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import {
  ArrowRight,
  Compass,
  Database,
  BrainCircuit,
  Globe,
  Search,
  Megaphone,
  GraduationCap,
  TrendingUp,
  MessageCircle,
} from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico%20de%20Orden';

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`py-20 md:py-24 ${className}`}>
    <div className="container mx-auto px-6 max-w-6xl">{children}</div>
  </section>
);

const Eyebrow = ({ children }) => (
  <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cyan-400 mb-4">
    {children}
  </span>
);

const ServiceCard = ({ icon: Icon, name, tag, price, pain, what, when, core = false }) => (
  <div
    className={`rounded-2xl p-7 flex flex-col h-full ${
      core
        ? 'border border-cyan-500/30 bg-cyan-500/5'
        : 'border border-white/10 bg-slate-900/50'
    }`}
  >
    <div className="flex items-start justify-between gap-4 mb-4">
      <div
        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
          core
            ? 'bg-cyan-950 border border-cyan-500/30 text-cyan-400'
            : 'bg-slate-800 border border-white/5 text-cyan-400'
        }`}
      >
        <Icon size={22} />
      </div>
      <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gray-500 text-right pt-1">
        {tag}
      </span>
    </div>

    <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
    <div className="text-lg font-bold text-cyan-400 mb-4">{price}</div>

    <p className="text-sm text-gray-400 italic mb-4 leading-relaxed">“{pain}”</p>
    <p className="text-sm text-gray-300 leading-relaxed mb-5 flex-grow">{what}</p>

    <div className="pt-4 border-t border-white/10">
      <p className="text-[0.7rem] font-bold uppercase tracking-wider text-gray-500 mb-1">
        Cuándo tiene sentido
      </p>
      <p className="text-xs text-gray-400 leading-relaxed">{when}</p>
    </div>
  </div>
);

export default function Servicios() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-4xl relative">
          <Eyebrow>Servicios</Eyebrow>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
            No vendo servicios sueltos.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              Vendo el orden. Esto es lo que uso.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl">
            Cada pieza de esta página resuelve un problema real. Pero ninguna se vende antes de
            saber qué le falta a tu negocio — porque vender una herramienta sin diagnóstico es
            exactamente cómo se rompen las empresas.
          </p>
          <div className="mt-8 inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-cyan-500/25 bg-cyan-500/5 px-5 py-4">
            <p className="text-sm text-cyan-200">
              <strong>Lanzamiento:</strong> los 3 primeros diagnósticos de esta etapa son gratuitos.
            </p>
            <Link
              to="/agenda"
              className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 whitespace-nowrap"
            >
              Reservar 30 min →
            </Link>
          </div>
        </div>
      </header>

      {/* NÚCLEO */}
      <Section id="nucleo" className="border-t border-white/5">
        <div className="mb-12 max-w-3xl">
          <Eyebrow>El núcleo</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Lo que convierte un negocio en predecible
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Dos piezas que van juntas: el orden primero, el sistema que lo sostiene después.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <ServiceCard
            icon={Compass}
            name="Estructura"
            tag="El programa"
            price="6.000 €"
            pain="Todo depende de mí y no sé por dónde empezar"
            what="Diagnóstico completo, rediseño de procesos, criterios de decisión por rol, datos y la tecnología a medida que sostiene el orden. Seis a ocho semanas. Documentado para que no dependa de mí."
            when="Siempre. Es el punto de partida de todo lo demás."
            core
          />
          <ServiceCard
            icon={Database}
            name="SOFI"
            tag="El sistema"
            price="4.500 € + 500 €/mes"
            pain="El orden existe, pero vive en mi cabeza y en tres Excels"
            what="El sistema operativo del despacho: propuesta, firma, cobro, documentos, auditoría con IA, ejecución por etapas, portal del cliente y entrega. Todo en un solo lugar."
            when="Cuando el negocio ya está ordenado y la operación necesita un sitio donde vivir."
            core
          />
        </div>
      </Section>

      {/* INSTRUMENTOS */}
      <Section id="instrumentos" className="bg-slate-900 border-y border-white/5">
        <div className="mb-12 max-w-3xl">
          <Eyebrow>Los instrumentos</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Las piezas que aceleran lo que ya existe
          </h2>
          <p className="text-gray-400 leading-relaxed">
            No son el sistema. Son lo que pones encima cuando el sistema ya funciona. Por eso
            también se venden solos — pero nunca antes de tiempo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            icon={BrainCircuit}
            name="Inteligencia y agentes"
            tag="Acelera el criterio"
            price="4.500 €"
            pain="Probé ChatGPT y no me sirvió para nada serio"
            what="Entrenamos la IA con el contexto real de tu negocio: criterios, límites, datos y evaluación. Agentes para análisis, redacción, investigación y seguimiento."
            when="Después de Estructura. Nunca antes: sin contexto, un agente es un becario brillante sin memoria."
          />
          <ServiceCard
            icon={TrendingUp}
            name="Planificación estratégica"
            tag="Recurrente"
            price="2.500 €/mes"
            pain="Tomo las decisiones importantes con la sensación del momento"
            what="Acompañamiento mensual para análisis, estrategia y planificación de crecimiento, con la IA como motor de análisis y no como oráculo."
            when="Cuando el negocio ya funciona sin ti en la operación y toca decidir hacia dónde crecer."
          />
          <ServiceCard
            icon={Globe}
            name="Desarrollo web"
            tag="Entrada"
            price="2.500 €"
            pain="Mi web no vende, solo existe"
            what="Sitios y landings construidas para convertir: arquitectura, copy, velocidad y medición. No plantillas disfrazadas."
            when="Cuando la web es parte del cuello de botella comercial. Siempre con auditoría previa."
          />
          <ServiceCard
            icon={Search}
            name="SEO + AIO"
            tag="Recurrente"
            price="1.500 €/mes"
            pain="No aparezco en Google ni me mencionan las IA"
            what="Posicionamiento en Google y en respuestas de IA: arquitectura de contenidos, datos estructurados y autoridad semántica."
            when="Cuando ya sabes qué vendes y a quién. El SEO amplifica un negocio claro; no arregla uno confuso."
          />
          <ServiceCard
            icon={Megaphone}
            name="Gestión SEM"
            tag="Recurrente"
            price="900 €/mes + inversión"
            pain="Pago anuncios y no sé qué funciona"
            what="Campañas con medición real: qué anuncio trae qué cliente y a qué coste. Sin métricas de vanidad."
            when="Cuando hay una oferta que ya convierte y solo falta volumen."
          />
          <ServiceCard
            icon={GraduationCap}
            name="Formación"
            tag="Entrada"
            price="900 €"
            pain="Mi equipo no sabe vender ni medir lo que hace"
            what="Formación práctica en marketing digital y uso estratégico de IA, adaptada a tu sector. Con casos, no con teoría."
            when="Cuando el equipo es el cuello de botella. También es la mejor forma de conocernos."
          />
        </div>
      </Section>

      {/* ORDEN */}
      <Section id="orden">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>El orden importa</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              El mismo servicio, en el orden equivocado,
              <br />
              <span className="text-cyan-400">es un problema nuevo.</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Un agente de IA sobre un negocio desordenado acelera el desorden. Una web nueva sin
              oferta clara es un folleto más caro. Un SEO sin proceso detrás llena el embudo de
              clientes que no puedes atender.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Por eso todo empieza con un diagnóstico. No para venderte algo más, sino para saber
              qué pieza necesita tu negocio — y en qué orden.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { n: '1', t: 'Plano', d: 'El Diagnóstico de Orden. Qué se rompe y qué falta. Sin esto, todo lo demás es una apuesta.' },
              { n: '2', t: 'Estructura', d: 'Procesos, datos, decisiones y tecnología propia. Aquí entra SOFI cuando la operación lo necesita.' },
              { n: '3', t: 'Inteligencia', d: 'La IA entrenada, en los bordes, acelerando el criterio.' },
              { n: '4', t: 'Crecimiento', d: 'Web, SEO, SEM y estrategia. Opcional. Ahora sí: hay algo que escalar.' },
            ].map((item) => (
              <div
                key={item.n}
                className="flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-slate-900/50"
              >
                <span className="w-9 h-9 rounded-lg bg-cyan-950 border border-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">
                  {item.n}
                </span>
                <div>
                  <h4 className="font-bold text-white text-sm">{item.t}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-slate-900 border-y border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿No sabes qué pieza te falta?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Ese es exactamente el trabajo del diagnóstico. Doce preguntas primero; después, una
            conversación.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold transition-all"
            >
              Hacer el test (3 minutos) <ArrowRight size={20} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-white/15 hover:border-cyan-500/50 text-white px-8 py-4 rounded-full font-bold transition-all"
            >
              <MessageCircle size={18} /> Hablar directamente
            </a>
          </div>
        </div>
      </Section>

      <footer className="py-10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 ALEJO MORENO.ai · Negocios Predecibles</p>
          <div className="flex items-center gap-6">
            <a href={WHATSAPP_URL} className="hover:text-cyan-400">WhatsApp</a>
            <a href="mailto:alejo@alejomoreno.ai" className="hover:text-cyan-400">
              alejo@alejomoreno.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
