import React from 'react';
import { Link } from 'react-router-dom';
import {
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
import Nav from './Nav';
import Footer from './Footer';
import { KickerRow, PillLink } from './components/Rv';

const WHATSAPP_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico';

const CORE = [
  {
    icon: Compass,
    name: 'Diagnóstico',
    tag: 'La entrada',
    price: 'US$750',
    pain: 'No sé por dónde empezar y todo el mundo me vende herramientas',
    what: 'Dos sesiones de 90 minutos y un mapa escrito de tu negocio: cómo entra el dinero, quién decide qué, dónde se rompe el flujo y qué debe existir antes de tocar la IA. Se descuenta si sigues.',
    when: 'Siempre. Es el punto de partida, y por eso los cinco primeros son gratuitos.',
    core: true,
  },
  {
    icon: Database,
    name: 'Sistema',
    tag: 'La etapa',
    price: 'US$6.000',
    pain: 'El negocio depende de mí y no hay un sistema que lo sostenga',
    what: 'Rediseño de procesos, criterios de decisión por rol, datos y la tecnología a medida que sostiene el orden, incluido SOFI cuando la operación lo necesita. Seis a ocho semanas. Documentado para que no dependa de mí.',
    when: 'Cuando el diagnóstico confirma que el problema es de estructura.',
    core: true,
  },
  {
    icon: BrainCircuit,
    name: 'IA',
    tag: 'La etapa',
    price: 'US$4.500',
    pain: 'Probé ChatGPT y no me sirvió para nada serio',
    what: 'Entrenamos la IA con el contexto real de tu negocio: criterios, límites, datos y evaluación. Agentes para análisis, redacción, investigación y seguimiento.',
    when: 'Después de Sistema. Nunca antes: sin contexto, un agente es un becario brillante sin memoria.',
    core: true,
  },
];

const GROWTH = [
  {
    icon: TrendingUp,
    name: 'Planificación estratégica',
    tag: 'Recurrente',
    price: 'US$2.500/mes',
    pain: 'Tomo las decisiones importantes con la sensación del momento',
    what: 'Acompañamiento mensual para análisis, estrategia y planificación de crecimiento, con la IA como motor de análisis y no como oráculo.',
    when: 'Cuando la estructura ya sostiene la operación y toca decidir hacia dónde crecer.',
  },
  {
    icon: Globe,
    name: 'Desarrollo web',
    tag: 'Entrada',
    price: 'US$2.500',
    pain: 'Mi web no vende, solo existe',
    what: 'Sitios y landings construidas para convertir: arquitectura, copy, velocidad y medición. No plantillas disfrazadas.',
    when: 'Cuando la web es parte del cuello de botella comercial. Siempre con auditoría previa.',
  },
  {
    icon: Search,
    name: 'SEO + AIO',
    tag: 'Recurrente',
    price: 'US$1.500/mes',
    pain: 'No aparezco en Google ni me mencionan las IA',
    what: 'Posicionamiento en Google y en respuestas de IA: arquitectura de contenidos, datos estructurados y autoridad semántica.',
    when: 'Cuando ya sabes qué vendes y a quién. El SEO amplifica un negocio claro; no arregla uno confuso.',
  },
  {
    icon: Megaphone,
    name: 'Gestión SEM',
    tag: 'Recurrente',
    price: 'US$900/mes + inversión',
    pain: 'Pago anuncios y no sé qué funciona',
    what: 'Campañas con medición real: qué anuncio trae qué cliente y a qué coste. Sin métricas de vanidad.',
    when: 'Cuando hay una oferta que ya convierte y solo falta volumen.',
  },
  {
    icon: Share2,
    name: 'Social Media Ads',
    tag: 'Recurrente',
    price: 'US$900/mes + inversión',
    pain: 'Publico en redes y no sé si alguien compra',
    what: 'Anuncios en Meta, Instagram y TikTok con medición real: qué creatividad trae qué cliente y a qué coste.',
    when: 'Cuando tu cliente ya está en redes y la oferta convierte. No antes.',
  },
  {
    icon: GraduationCap,
    name: 'Formación',
    tag: 'Entrada',
    price: 'US$900',
    pain: 'Mi equipo no sabe vender ni medir lo que hace',
    what: 'Formación práctica en marketing digital y uso estratégico de IA, adaptada a tu sector. Con casos, no con teoría.',
    when: 'Cuando el equipo es el cuello de botella. También es la mejor forma de conocernos.',
  },
];

const ORDER = [
  {
    n: '1',
    t: 'Diagnóstico',
    d: 'El mapa del negocio. Qué se rompe y qué falta. Sin esto, todo lo demás es una apuesta.',
  },
  {
    n: '2',
    t: 'Sistema',
    d: 'Procesos, datos, decisiones y tecnología propia. Aquí entra SOFI cuando la operación lo necesita.',
  },
  {
    n: '3',
    t: 'IA',
    d: 'Los agentes entrenados, en los bordes, acelerando el criterio.',
  },
  {
    n: '4',
    t: 'Crecimiento',
    d: 'Web, SEO, SEM y estrategia. Opcional. Ahora sí: hay algo que escalar.',
  },
];

const ServiceItem = ({ icon: Icon, name, tag, price, pain, what, when, core = false }) => (
  <article className={`rv-service${core ? ' core' : ''}`}>
    <div className="rv-service-top">
      <span className="tag">{tag}</span>
      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
    </div>
    <h3>{name}</h3>
    <div className="rv-service-price">{price}</div>
    <p className="rv-service-pain">“{pain}”</p>
    <p className="rv-service-what">{what}</p>
    <div className="rv-service-when">
      <p className="k">Cuándo tiene sentido</p>
      <p>{when}</p>
    </div>
  </article>
);

export default function Servicios() {
  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead">
        <div className="rv-wrap rv-masthead-inner">
          <p className="rv-masthead-kicker">Otros servicios</p>
          <h1>
            No vendo piezas sueltas.
            <em>Construyo la estructura que te deja escalar.</em>
          </h1>
          <p className="rv-masthead-lead">
            Esto es lo que uso para hacerlo. Cada pieza resuelve un problema real, pero ninguna se
            vende antes de saber qué le falta a tu empresa — porque vender una herramienta sin
            diagnóstico es exactamente cómo se rompen las empresas.
          </p>
          <div className="rv-masthead-note">
            <p>
              <strong>Lanzamiento:</strong> los 5 primeros diagnósticos de esta etapa son gratuitos.
            </p>
            <Link to="/agenda/">Reservar 30 min →</Link>
          </div>
        </div>
      </header>

      <main>
        {/* NÚCLEO */}
        <section id="nucleo" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="El núcleo" right="01 / 04" />
            <div className="rv-sect-head">
              <h2>Lo que convierte una empresa en una Frontier Firm</h2>
              <p>
                Tres piezas que van juntas: el orden, el software que lo sostiene y la IA que piensa
                encima.
              </p>
            </div>

            <div className="rv-service-grid">
              {CORE.map((s) => (
                <ServiceItem key={s.name} {...s} />
              ))}
            </div>
          </div>
        </section>

        {/* INSTRUMENTOS */}
        <section id="instrumentos" className="rv-section rv-section--deep">
          <div className="rv-wrap">
            <KickerRow left="Crecimiento · opcional" right="02 / 04" />
            <div className="rv-sect-head">
              <h2>Los módulos que aceleran lo que ya funciona</h2>
              <p>
                No son el sistema. Son lo que pones encima cuando la estructura ya sostiene la
                operación. Por eso también se venden solos — pero nunca antes de tiempo.
              </p>
            </div>

            <div className="rv-service-grid">
              {GROWTH.map((s) => (
                <ServiceItem key={s.name} {...s} />
              ))}
            </div>
          </div>
        </section>

        {/* ORDEN */}
        <section id="orden" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="El orden importa" right="03 / 04" />
            <div className="rv-order-grid">
              <div>
                <h2 className="rv-h2 rv-h2--md">
                  El mismo servicio, en el orden equivocado,{' '}
                  <em>es un problema nuevo.</em>
                </h2>
                <div className="rv-body">
                  <p>
                    Un agente de IA sobre un negocio desordenado acelera el desorden. Una web nueva
                    sin oferta clara es un folleto más caro. Un SEO sin proceso detrás llena el
                    embudo de clientes que no puedes atender.
                  </p>
                  <p>
                    Por eso todo empieza con un diagnóstico. No para venderte algo más, sino para
                    saber qué pieza necesita tu negocio — y en qué orden.
                  </p>
                </div>
              </div>

              <ol className="rv-order-list">
                {ORDER.map((item) => (
                  <li key={item.n} className="rv-order-item">
                    <span className="n">{item.n}</span>
                    <div>
                      <h4>{item.t}</h4>
                      <p>{item.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rv-final">
          <div className="rv-wrap rv-final-inner">
            <h2>¿No sabes qué pieza te falta?</h2>
            <p className="rv-final-lead">
              Ese es exactamente el trabajo del diagnóstico. Doce preguntas primero; después, una
              conversación.
            </p>
            <div className="rv-final-actions">
              <div className="rv-final-buttons">
                <PillLink to="/frontier-firms/#test">Hacer el test (2 minutos)</PillLink>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rv-pill-outline"
                >
                  <MessageCircle size={18} /> Hablar directamente
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
