import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Compass,
  Database,
  BrainCircuit,
  ChevronDown,
  MessageCircle,
  AlertTriangle,
  TrendingUp,
  Play,
} from 'lucide-react';

import TestDespacho from './TestDespacho';
import Nav from './Nav';
import Footer from './Footer';
import { KickerRow, PillLink, PillA, ArrowLink } from './components/Rv';

const DIAGNOSTIC_URL =
  'https://wa.me/34655328878?text=Hola%20Alejo%2C%20quiero%20el%20Diagn%C3%B3stico';

const scrollToSection = (e, id) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rv-faq-item">
      <button
        type="button"
        className="rv-faq-q"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown size={19} aria-hidden="true" />
      </button>
      {open && <p className="rv-faq-a">{a}</p>}
    </div>
  );
};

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
        className="rv-shot-btn"
        aria-label={`Ampliar: ${alt}`}
      >
        {children}
        <span className="rv-zoom-hint">Ampliar</span>
      </button>

      {open && (
        <div
          className="rv-lightbox"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
          <button
            type="button"
            className="rv-lightbox-close"
            onClick={() => setOpen(false)}
          >
            Cerrar ✕
          </button>
        </div>
      )}
    </>
  );
};

const SOFI_VIDEO_ID = 'w1ZP58FGa5g';

const SofiVideo = () => {
  const [play, setPlay] = useState(false);

  return (
    <div className="rv-video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${SOFI_VIDEO_ID}?autoplay=1&rel=0`}
          title="SOFI, contado por SOFI"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          aria-label="Reproducir el vídeo de SOFI"
        >
          <img
            src={`https://i.ytimg.com/vi/${SOFI_VIDEO_ID}/maxresdefault.jpg`}
            alt="SOFI, contado por SOFI"
            loading="lazy"
          />
          <span className="rv-video-shade" />
          <span className="rv-video-play">
            <Play size={28} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
};

const CATEGORY = [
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
];

const METHOD = [
  {
    n: '01',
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
    n: '02',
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
    n: '03',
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
    n: '04',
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
];

const FLOW = ['Entra', 'Acta', 'Propuesta', 'Pago', 'Servicio', 'Entregables', 'Fidelización'];

const MORNING = [
  { t: 'Propuesta para Olivia Ficticio', s: 'Visa de cónyuge · US$650' },
  { t: 'Documento de Carla Muestra', s: 'Pasaporte revisado por la IA · 2 dudas' },
  { t: 'Acta de la reunión de ayer', s: 'Sergio Ejemplo · lista para enviar' },
];

const FAQS = [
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
];

export default function NegociosPredecibles() {
  return (
    <div className="rv-page">
      <Nav />

      {/* PORTADA */}
      <header className="rv-fcover">
        <div className="rv-wrap rv-fcover-grid">
          <div>
            <p className="rv-kicker">Para dueños de servicios que quieren escalar</p>

            <h1>
              Convierte lo que sabes
              <em>en una empresa que escala.</em>
            </h1>

            <p className="rv-fcover-sub">Tú en la dirección. Un sistema en la operación.</p>

            <p className="rv-fcover-lead">
              Convierto tu conocimiento, tus reglas y tu experiencia en un sistema que opera. Te saco
              del día a día para que decidas hacia dónde va tu empresa.
            </p>

            <div className="rv-fcover-actions">
              <PillLink to="/agenda">Reservar 30 minutos</PillLink>
              <a
                href="#metodo"
                onClick={(e) => scrollToSection(e, 'metodo')}
                className="rv-pill-outline"
              >
                Ver el método
              </a>
            </div>

            <a
              href="#caso"
              onClick={(e) => scrollToSection(e, 'caso')}
              className="rv-arrow-link is-light"
            >
              Ver el caso: de US$493 a US$14.000/mes <span aria-hidden="true">→</span>
            </a>

            <p className="rv-fcover-note">No es trabajar menos. Es que cada hora valga más.</p>
          </div>

          <div className="rv-fcover-index">
            <p className="rv-fcover-index-k">En esta página</p>
            <ol>
              <li>
                <span className="n">01</span>
                <a className="t" href="#techo" onClick={(e) => scrollToSection(e, 'techo')}>
                  El techo
                </a>
              </li>
              <li>
                <span className="n">02</span>
                <a className="t" href="#caso" onClick={(e) => scrollToSection(e, 'caso')}>
                  El caso
                </a>
              </li>
              <li>
                <span className="n">03</span>
                <a className="t" href="#metodo" onClick={(e) => scrollToSection(e, 'metodo')}>
                  El método
                </a>
              </li>
              <li>
                <span className="n">04</span>
                <a className="t" href="#oferta" onClick={(e) => scrollToSection(e, 'oferta')}>
                  La entrada
                </a>
              </li>
            </ol>
          </div>
        </div>
      </header>

      <main>
        {/* EL TECHO */}
        <section id="techo" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="01 — El techo" right="El problema" />

            <div className="rv-ceiling-grid">
              <h2 className="rv-h2">
                Trabajar más
                <br />
                <em>ya no te hace crecer.</em>
              </h2>

              <div className="rv-body">
                <p>
                  Llevas años subiendo la apuesta: más clientes, más servicios, más horas. Y el
                  negocio creció. Creció hasta el tamaño de una sola persona.
                </p>
                <p>
                  Ese es el techo. No es falta de ganas: es que todo lo importante sigue pasando por
                  ti.
                </p>
                <p>
                  Y cuando alguien te sugiere delegar, contestas lo que contestamos todos:{' '}
                  <strong>“nadie lo hace tan bien como yo”</strong>. Puede que sea verdad. El problema
                  es que, mientras sea verdad, el negocio no puede pasar de ti.
                </p>
                <p>
                  La IA no cambia ese techo. Si la conectas a un negocio que depende de ti, solo
                  consigues que dependa de ti más rápido.
                </p>
                <p>
                  Lo que lo cambia es otra cosa: sacar tu criterio de tu cabeza y convertirlo en una
                  estructura que otros puedan ejecutar.
                </p>
                <p className="aside-note">
                  (Si todavía no has empezado, estás en el mejor punto: no tienes ningún desastre que
                  desmontar.)
                </p>
              </div>
            </div>

            <p className="rv-statement">
              No te falta ambición. Te falta una <em>estructura que la aguante</em>.
            </p>
          </div>
        </section>

        {/* CASO */}
        <section id="caso" className="rv-section rv-case">
          <div className="rv-wrap">
            <KickerRow left="02 — El caso" right="Colombian Passport · 2024–2026" />

            <div className="rv-case-head">
              <div>
                <div className="rv-big-num">28x</div>
                <p className="rv-big-num-label">
                  Facturación mensual: de US$493 a US$14.000 en dos años.
                </p>
              </div>
              <div>
                <h2>De US$493 al mes a US$14.000.</h2>
                <p className="sub">Empezó sola, sin equipo y sin oficina.</p>
              </div>
            </div>

            <div className="rv-media-row">
              <span className="rv-shot-rating">
                <b>★★★★★</b> 5,0 · +100 reseñas
              </span>

              <figure className="rv-shot">
                <div className="bar">
                  <i />
                  <i />
                  <i />
                  <span>colombianpassport.com</span>
                </div>
                <Zoom
                  src="/colombianpassport-home.jpg"
                  alt="Web de Colombian Passport, la firma del caso"
                >
                  <img
                    src="/colombianpassport-home.jpg"
                    alt="Web de Colombian Passport, la firma del caso"
                    width="1140"
                    height="688"
                  />
                </Zoom>
              </figure>

              <p className="rv-figcap">
                <b>Fig. 01</b> — Colombian Passport, la firma de Camila y Mariangela. De Colombia a
                España, con Panamá en expansión.
              </p>

              <div className="rv-pull">
                <span className="mark" aria-hidden="true">
                  “
                </span>
                <p>
                  Pensaba resolverlo con ChatGPT y me rechazaron. Con Camila lo conseguí.
                </p>
                <cite>Robin Criel · Reseña de Google</cite>
              </div>
            </div>

            <div className="rv-story-row">
              <div className="rv-story">
                <p>
                  Camila Ocampo es abogada de inmigración. Montó Colombian Passport, su propia firma,
                  y en octubre de 2024 cada caso era artesanal: documentos por correo, propuestas
                  reescritas, precios decididos bajo presión y todo el conocimiento en su cabeza.
                </p>
                <p>
                  Durante los primeros meses <strong>no tocamos la IA</strong>. Se ordenó el negocio:
                  una base de datos como fuente única de verdad, carpetas, scripts de correo,
                  respuestas tipo, catálogo, plantillas y flujos.
                </p>
                <p>
                  Después construimos <strong>SOFI</strong>, el sistema que cubre la cadena completa
                  del caso. Y solo al final llegó la IA: agentes de SEO, de SEM, un copiloto y un
                  agente de correo. Ninguno en el centro.
                </p>
                <p>
                  Hoy son dos abogadas: Camila en la dirección y el servicio al cliente, y Mariangela
                  en la operación. La firma se expande a España y Panamá.
                </p>
              </div>

              <aside className="rv-side">
                <p className="k">Los cuatro movimientos</p>
                <div className="rv-side-item">
                  <span className="n">01</span>
                  <div>
                    <h4>El orden</h4>
                    <p>Base de datos, carpetas, scripts, respuestas tipo, catálogo, plantillas y flujos.</p>
                  </div>
                </div>
                <div className="rv-side-item">
                  <span className="n">02</span>
                  <div>
                    <h4>SOFI</h4>
                    <p>El sistema que cubre la cadena completa del caso.</p>
                  </div>
                </div>
                <div className="rv-side-item">
                  <span className="n">03</span>
                  <div>
                    <h4>La IA</h4>
                    <p>Agentes de SEO, SEM, un copiloto y un agente de correo. Ninguno en el centro.</p>
                  </div>
                </div>
                <div className="rv-side-item">
                  <span className="n">04</span>
                  <div>
                    <h4>La expansión</h4>
                    <p>Dos abogadas y una firma que ya se expande a España y Panamá.</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* BANDA DE LA PRUEBA */}
        <section className="rv-band">
          <div className="rv-wrap">
            <KickerRow left="La prueba en números" right="24 meses" dark />

            <div className="rv-band-grid">
              <div>
                <div className="v">28x</div>
                <div className="l">Facturación · US$493 → US$14.000/mes</div>
              </div>
              <div>
                <div className="v">US$159.284</div>
                <div className="l">En 24 meses · 633 pedidos</div>
              </div>
              <div>
                <div className="v">+137%</div>
                <div className="l">Interanual · ene–sep 2026 vs. 2025</div>
              </div>
              <div>
                <div className="v">64</div>
                <div className="l">Casos por persona · antes 18 al mes</div>
              </div>
            </div>

            <div className="rv-band-foot">
              <p className="rv-band-note">
                Detrás de estos números: <strong>90 automatizaciones</strong>,{' '}
                <strong>3× capacidad operativa</strong> y <strong>5,0 en Google</strong>.
              </p>
              <Link to="/agenda" className="rv-band-link">
                Reservar 30 minutos <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="rv-band-disclaimer">
              <AlertTriangle size={15} aria-hidden="true" />
              <span>
                Sí, es mi mujer. Por eso pongo los números y el sistema a la vista: para que lo
                juzgues tú, no mi apellido.
              </span>
            </p>
          </div>
        </section>

        {/* CATEGORÍA */}
        <section id="categoria" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="03 — La categoría" right="Frontier Firm" />

            <div className="rv-cat-grid">
              <div>
                <h2 className="rv-h2 rv-h2--md">
                  Una Frontier Firm:
                  <br />
                  <em>la diriges tú, la opera el sistema.</em>
                </h2>

                <p className="rv-cat-quote">
                  En Silicon Valley lo llaman <em>human-led, AI-operated</em>. En la práctica son
                  cuatro cosas, y van en este orden.
                </p>

                <div className="rv-body">
                  <p>
                    El activo que las hace posibles es el{' '}
                    <strong>cerebro de tu empresa</strong>: tu criterio, tus reglas y tu experiencia,
                    escritos y conectados, para que personas y agentes lean de ahí antes de actuar.
                  </p>
                </div>
              </div>

              <div className="rv-cat-list">
                {CATEGORY.map((item) => (
                  <div key={item.n} className="rv-cat-item">
                    <span className="n">{item.n}</span>
                    <div>
                      <h3>{item.t}</h3>
                      <p>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rv-cat-close">
              <p className="p1">
                Llega el cliente que llevabas meses buscando y, en lugar de celebrarlo, te entra el
                vértigo: ¿de dónde saco horas para atenderlo?
              </p>
              <p className="p2">
                En una Frontier Firm ese vértigo desaparece. El cliente entra y el sistema ya sabe qué
                hacer con él.
              </p>
              <p className="p3">
                Dejas de calcular si te da la vida. <span className="mark">Por fin tienes espacio</span>{' '}
                para crecer.
              </p>
            </div>
          </div>
        </section>

        {/* MÉTODO */}
        <section id="metodo" className="rv-section rv-section--deep">
          <div className="rv-wrap">
            <KickerRow left="04 — El método" right="Cuatro etapas, en orden" />

            <div className="rv-method-head">
              <h2>Método Frontier Firm</h2>
              <p>
                Construí el método y la tecnología que lo sostiene, para que el dueño y la IA se
                repartan el trabajo en vez de estorbarse. Tú aportas el criterio. La IA piensa. Las
                reglas ejecutan. El sistema lo hace repetible.
              </p>
              <p>
                Y se llama como lo que te llevas: <strong>una Frontier Firm</strong>. Cuatro etapas,
                en este orden, sin saltarse ninguna.
              </p>
            </div>

            <div className="rv-methods">
              {METHOD.map((e) => {
                const Icon = e.icon;
                return (
                  <div key={e.title} className="rv-method">
                    <div className="rv-method-aside">
                      <div className="top">
                        <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                        Etapa {e.n}
                      </div>
                      <h3>{e.title}</h3>
                      <div className="rv-method-price">{e.price}</div>
                    </div>

                    <div className="rv-method-body">
                      {e.paras.map((t) => (
                        <p key={t}>{t}</p>
                      ))}

                      <div className="rv-method-meta">
                        <div>
                          <p className="k">Entregable</p>
                          <p>{e.out}</p>
                        </div>
                        <div>
                          <p className="k">Cuándo</p>
                          <p>{e.when}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SOFI */}
        <section id="sofi" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="05 — Por dentro" right="SOFI" />

            <div className="rv-sofi-head">
              <h2>Así funciona por dentro el negocio de Camila</h2>
              <p>
                Esto es SOFI, el sistema que construimos dentro de Colombian Passport. No es un CRM:
                es el sitio donde el negocio dejó de depender de la memoria de Camila. Los leads se
                contestan, los clientes se crean con sus datos, los briefs, las actas y el As-is de
                cada servicio se escriben en segundos, las facturas salen solas y cada servicio avanza
                con su flujo. La IA hace lo repetible. Ella hace lo que no se puede repetir.
              </p>
              <p>
                En su caso, todo vivía en Excels, en WhatsApps y en su cabeza. Por eso se construyó.
                En el tuyo, si ya hay un sistema que funciona —un CRM, un ERP, una herramienta de tu
                sector—, no lo tiramos: ordenamos lo que tienes y lo conectamos.
              </p>

              <div className="rv-quote-line">
                <p>
                  «No soy un chatbot al que le hacen preguntas sueltas. Soy el sistema operativo de
                  esta firma.»
                </p>
                <cite>SOFI · el sistema de Colombian Passport</cite>
              </div>
            </div>

            <div className="rv-order-card">
              <p className="k">El orden primero</p>
              <h3>Antes de configurar SOFI, rediseñamos cómo funcionaba el negocio de Camila.</h3>
              <p>
                Cómo entraba un cliente, quién decidía qué, dónde vivía cada dato y qué pasaba cuando
                alguien faltaba. Eso no lo resuelve un software: lo resuelve una decisión. SOFI es
                donde esa decisión se quedó.
              </p>

              <div className="rv-flow">
                {FLOW.map((t, i) => (
                  <div key={t} className="rv-flow-item">
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="t">{t}</span>
                  </div>
                ))}
              </div>

              <p className="foot">
                Cada paso define qué se hace, cómo se hace, quién lo hace y qué debe estar resuelto
                antes de pasar al siguiente. Todo con el criterio del experto. Ese es el material que
                después usa la IA.
              </p>
            </div>

            <div className="rv-video-block">
              <p className="rv-video-label">SOFI, contado por SOFI</p>
              <SofiVideo />
            </div>

            <div className="rv-next-card">
              <p className="k">La siguiente puerta</p>
              <h3>El comprador agéntico no pasa por un lead.</h3>
              <p>
                El agente de un cliente consulta tu catálogo, verifica precios, plazos y condiciones
                por MCP, y decide. No hay nurturing: hay verificación. SOFI ya ofrece un MCP para
                vender tus servicios a Claude, Muse, Dot, Gemini y Hermes.
              </p>
              <div className="rv-next-flow">
                {['Agente comprador', 'MCP', 'SOFI', 'Servicio contratado'].map((t, i) => (
                  <React.Fragment key={t}>
                    <span className="rv-flow-chip">{t}</span>
                    {i < 3 && (
                      <span className="arr" aria-hidden="true">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <p className="rv-sofi-close">
              Eso es dirigir una Frontier Firm: la IA escribe, revisa y persigue.
              <span>Tú te dedicas a hacerlo crecer.</span>
            </p>
          </div>
        </section>

        {/* TU MAÑANA */}
        <section className="rv-morning">
          <div className="rv-wrap">
            <KickerRow left="Tu mañana" right="Un día cualquiera" dark />

            <h2>
              Tres cosas requieren tu criterio.
              <em>El resto ya está hecho.</em>
            </h2>

            <div className="rv-morning-card">
              <div className="rv-morning-top">
                <span>Hoy · 08:00</span>
                <span>3 pendientes</span>
              </div>

              {MORNING.map((item) => (
                <div key={item.t} className="rv-morning-item">
                  <div>
                    <h4>{item.t}</h4>
                    <p>{item.s}</p>
                  </div>
                  <div className="rv-morning-actions">
                    <span className="rv-tag-btn is-primary">Aprobar</span>
                    <span className="rv-tag-btn">Rechazar</span>
                    <span className="rv-tag-btn">Feedback</span>
                  </div>
                </div>
              ))}

              <p className="rv-morning-note">
                No abres el correo para saber qué pasa. Abres una tarjeta que ya viene decidida.
              </p>
            </div>
          </div>
        </section>

        {/* QUIÉN SOY */}
        <section className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="Quién soy" right="Alejandro Moreno" />

            <div className="rv-about-grid">
              <div>
                <h2>No soy un consultor que aprendió tecnología.</h2>
                <p>
                  Empecé en 2003 fundando una empresa de software en Colombia. Pasé por el Estado,
                  dirigí áreas comerciales, abrí mercados para multinacionales y llegué a dirigir la
                  región Andina de un grupo de comunicación, con la cuenta de PepsiCo Foods en tres
                  países.
                </p>
                <p>
                  En 2024 lo dejé para construir el sistema de Colombian Passport. Ahí confirmé lo que
                  ahora vendo.
                </p>
                <ArrowLink to="/">Leer la historia completa</ArrowLink>
              </div>

              <figure className="rv-figure">
                <img src="/alejo-retrato.jpg" alt="Alejandro Moreno" loading="lazy" />
                <figcaption>
                  <b>Alejandro Moreno</b> — Fundador de alejomoreno.ai.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* TEST */}
        <section id="test" className="rv-section rv-test-section">
          <div className="rv-wrap">
            <KickerRow left="Empieza aquí" right="12 afirmaciones · 2 minutos" />

            <div className="rv-test-grid">
              <div className="rv-test-intro">
                <h2>¿Puede tu empresa crecer sin romperse?</h2>
                <p>
                  12 afirmaciones. 2 minutos. Te decimos si tu empresa está lista para escalar o si el
                  techo está en la operación. Sin registro, sin llamada obligatoria.
                </p>
                <p>
                  Al terminar verás tu puntuación sobre 24 y qué significa. Si sales alto, te diré
                  exactamente por dónde empezaría. Si sales bajo, te diré que no me necesitas para
                  ordenar.
                </p>

                <ul className="rv-test-ranges">
                  <li>
                    <span>0–7</span>
                    <span>Lista para escalar</span>
                  </li>
                  <li>
                    <span>8–15</span>
                    <span>Crece a tu costa</span>
                  </li>
                  <li>
                    <span>16–24</span>
                    <span>El techo está en la operación</span>
                  </li>
                </ul>

                <p className="tiny">
                  Sin registro. Al terminar puedes enviarte el resultado por WhatsApp y te digo qué
                  haría yo.
                </p>
              </div>

              <TestDespacho />
            </div>
          </div>
        </section>

        {/* OFERTA */}
        <section id="oferta" className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="La entrada" right="5 cupos" />

            <div className="rv-offer">
              <div className="rv-offer-head">
                <h2>
                  Cinco Diagnósticos
                  <em>gratuitos.</em>
                </h2>
                <p>Estoy construyendo los primeros casos de Frontier Firm.</p>
              </div>

              <div className="rv-offer-grid">
                <div className="rv-offer-main">
                  <p>
                    A los cinco primeros negocios les hago el Diagnóstico sin coste: dos sesiones de
                    90 minutos y un documento con los cuellos de botella de tu empresa y el Diseño
                    Sistémico necesario para resolverlos. A cambio, te pido que me dejes documentar el
                    resultado como caso.
                  </p>

                  <ul className="rv-offer-list">
                    {[
                      'Dos sesiones de 90 minutos',
                      'El mapa de dónde está tu techo: flujo de valor, decisiones y datos',
                      'El documento con los cuellos de botella y el Diseño Sistémico para resolverlos',
                    ].map((t) => (
                      <li key={t}>
                        <CheckCircle2 size={18} strokeWidth={1.8} aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="note">
                    Después de los cinco, el Diagnóstico vuelve a US$750 y se descuenta al 100% si
                    sigues con Sistema.
                  </p>
                </div>

                <div className="rv-offer-side">
                  <div className="rv-card">
                    <p className="k">La letra pequeña</p>
                    <p>
                      <strong>Lo que no prometo:</strong> que tu negocio crezca todos los meses. Nadie
                      honesto puede prometer eso. Prometo que la operación deje de depender de ti,
                      para que puedas dedicarte a hacerla crecer.
                    </p>
                  </div>

                  <div className="rv-offer-cta">
                    <PillLink to="/agenda">Reservar 30 minutos</PillLink>
                    <p className="tiny">
                      Es una llamada de 30 minutos. No te vendo nada: veo si encajas para uno de los
                      cinco Diagnósticos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="rv-section">
          <div className="rv-wrap">
            <KickerRow left="Preguntas" right="Lo que suelen preguntar" />

            <div className="rv-sect-head">
              <h2>Lo que suelen preguntar</h2>
            </div>

            <div className="rv-faq">
              {FAQS.map((f) => (
                <Faq key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="rv-final">
          <div className="rv-wrap rv-final-inner">
            <h2>
              Si cada cliente nuevo te cuesta más horas,
              <em>el problema no es la IA</em>
            </h2>
            <p className="rv-final-lead">Es la estructura. Y la estructura tiene fecha de inicio.</p>

            <div className="rv-final-actions">
              <div className="rv-final-buttons">
                <PillA href="#test" onClick={(e) => scrollToSection(e, 'test')}>
                  Hacer el test (2 minutos)
                </PillA>
                <a
                  href={DIAGNOSTIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rv-pill-outline"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Quiero el Diagnóstico
                </a>
              </div>
            </div>

            <p className="rv-final-note">
              12 afirmaciones. Resultado inmediato. Si no encajas, te lo digo en la primera llamada.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
