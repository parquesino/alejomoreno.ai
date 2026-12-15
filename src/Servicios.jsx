import React from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import {
  ArrowRight,
  Compass,
  Database,
  BrainCircuit,
  Globe,
  Search,
  Megaphone,
  Share2,
  GraduationCap,
  TrendingUp,
  MessageCircle,
} from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico';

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
    <div className="tema-editorial min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-4xl relative">
          <Eyebrow>Otros servicios</Eyebrow>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
            No vendo piezas sueltas.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              Construyo la estructura que te deja escalar.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl">
            Esto es lo que uso para hacerlo. Cada pieza resuelve un problema real, pero ninguna se
            vende antes de saber qué le falta a tu empresa — porque vender una herramienta sin
            diagnóstico es exactamente cómo se rompen las empresas.
          </p>
          <div className="mt-8 inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-cyan-500/25 bg-cyan-500/5 px-5 py-4">
            <p className="text-sm text-cyan-200">
              <strong>Lanzamiento:</strong> los 5 primeros diagnósticos de esta etapa son gratuitos.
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
            Lo que convierte una empresa en una Frontier Firm
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Tres piezas que van juntas: el orden, el software que lo sostiene y la IA que piensa
            encima.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            icon={Compass}
            name="Diagnóstico"
            tag="La entrada"
            price="US$750"
            pain="No sé por dónde empezar y todo el mundo me vende herramientas"
            what="Dos sesiones de 90 minutos y un mapa escrito de tu negocio: cómo entra el dinero, quién decide qué, dónde se rompe el flujo y qué debe existir antes de tocar la IA. Se descuenta si sigues."
            when="Siempre. Es el punto de partida, y por eso los cinco primeros son gratuitos."
            core
          />
          <ServiceCard
            icon={Database}
            name="Sistema"
            tag="La etapa"
            price="US$6.000"
            pain="El negocio depende de mí y no hay un sistema que lo sostenga"
            what="Rediseño de procesos, criterios de decisión por rol, datos y la tecnología a medida que sostiene el orden, incluido SOFI cuando la operación lo necesita. Seis a ocho semanas. Documentado para que no dependa de mí."
            when="Cuando el diagnóstico confirma que el problema es de estructura."
            core
          />
          <ServiceCard
            icon={BrainCircuit}
            name="IA"
            tag="La etapa"
            price="US$4.500"
            pain="Probé ChatGPT y no me sirvió para nada serio"
            what="Entrenamos la IA con el contexto real de tu negocio: criterios, límites, datos y evaluación. Agentes para análisis, redacción, investigación y seguimiento."
            when="Después de Sistema. Nunca antes: sin contexto, un agente es un becario brillante sin memoria."
            core
          />
        </div>
      </Section>

      {/* INSTRUMENTOS */}
      <Section id="instrumentos" className="bg-slate-900 border-y border-white/5">
        <div className="mb-12 max-w-3xl">
          <Eyebrow>Crecimiento · opcional</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Los módulos que aceleran lo que ya funciona
          </h2>
          <p className="text-gray-400 leading-relaxed">
            No son el sistema. Son lo que pones encima cuando la estructura ya sostiene la operación. Por eso
            también se venden solos — pero nunca antes de tiempo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            icon={TrendingUp}
            name="Planificación estratégica"
            tag="Recurrente"
            price="US$2.500/mes"
            pain="Tomo las decisiones importantes con la sensación del momento"
            what="Acompañamiento mensual para análisis, estrategia y planificación de crecimiento, con la IA como motor de análisis y no como oráculo."
            when="Cuando la estructura ya sostiene la operación y toca decidir hacia dónde crecer."
          />
          <ServiceCard
            icon={Globe}
            name="Desarrollo web"
            tag="Entrada"
            price="US$2.500"
            pain="Mi web no vende, solo existe"
            what="Sitios y landings construidas para convertir: arquitectura, copy, velocidad y medición. No plantillas disfrazadas."
            when="Cuando la web es parte del cuello de botella comercial. Siempre con auditoría previa."
          />
          <ServiceCard
            icon={Search}
            name="SEO + AIO"
            tag="Recurrente"
            price="US$1.500/mes"
            pain="No aparezco en Google ni me mencionan las IA"
            what="Posicionamiento en Google y en respuestas de IA: arquitectura de contenidos, datos estructurados y autoridad semántica."
            when="Cuando ya sabes qué vendes y a quién. El SEO amplifica un negocio claro; no arregla uno confuso."
          />
          <ServiceCard
            icon={Megaphone}
            name="Gestión SEM"
            tag="Recurrente"
            price="US$900/mes + inversión"
            pain="Pago anuncios y no sé qué funciona"
            what="Campañas con medición real: qué anuncio trae qué cliente y a qué coste. Sin métricas de vanidad."
            when="Cuando hay una oferta que ya convierte y solo falta volumen."
          />
          <ServiceCard
            icon={Share2}
            name="Social Media Ads"
            tag="Recurrente"
            price="US$900/mes + inversión"
            pain="Publico en redes y no sé si alguien compra"
            what="Anuncios en Meta, Instagram y TikTok con medición real: qué creatividad trae qué cliente y a qué coste."
            when="Cuando tu cliente ya está en redes y la oferta convierte. No antes."
          />
          <ServiceCard
            icon={GraduationCap}
            name="Formación"
            tag="Entrada"
            price="US$900"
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
              { n: '1', t: 'Diagnóstico', d: 'El mapa del negocio. Qué se rompe y qué falta. Sin esto, todo lo demás es una apuesta.' },
              { n: '2', t: 'Sistema', d: 'Procesos, datos, decisiones y tecnología propia. Aquí entra SOFI cuando la operación lo necesita.' },
              { n: '3', t: 'IA', d: 'Los agentes entrenados, en los bordes, acelerando el criterio.' },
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
              to="/frontier-firms#test"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold transition-all"
            >
              Hacer el test (2 minutos) <ArrowRight size={20} />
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

      <Footer />
    </div>
  );
}
