import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import Nav from './Nav';
import Footer from './Footer';
import XLogo from './XLogo';

const LESSONS = [
  'La IA no arregla un negocio desordenado. Lo acelera.',
  'Lo que se repite se resuelve con reglas. Lo que requiere criterio, con IA.',
  'Primero el orden. Después el sistema. Después la IA.',
  'La tecnología debe ser del cliente, no alquilada.',
];

const HOW_I_WORK = [
  'No vendo horas: vendo sistemas que se quedan.',
  'Si en el diagnóstico veo que no te sirve, te lo digo.',
  'El sistema se documenta y queda en tus manos.',
];

const PROOF = [
  ['US$159.284', 'Acumulado en 24 meses'],
  ['64', 'Casos por persona al mes'],
  ['90', 'Automatizaciones en producción'],
];

const STAGE_1 = (
  <>
    <p>
      Fundé Laprog Software en Colombia y dirigí la compañía durante siete años: productos
      propios, un carrito de compras y portales de Gobierno en Línea. Después creé Digital Brand
      para resolver una necesidad de marketing digital que no encontrábamos fuera.
    </p>
    <p>
      En Celmedia dirigí I+D y construí «Conversemos», la estrategia con la que Acción Social
      atendía a sus ciudadanos por teléfono móvil. Fue finalista en los premios excelGEL 2011 del
      Ministerio TIC y recibió una mención de la Organización de Estados Americanos.
    </p>
    <figure className="rv-figure rv-figure--bw">
      <img
        src="/alejo-laprog.jpg"
        alt="Primera oficina de Laprog Software"
        loading="lazy"
      />
      <figcaption>
        <b>Fig. 01</b> — Inicios de Laprog · 2003
      </figcaption>
    </figure>
  </>
);

const STAGE_2 = (
  <>
    <p>
      Monté el área comercial de Clickidea y la dejé con clientes en hoteles, aire acondicionado,
      baños portátiles, cultivos de palma, retail y laboratorios.
    </p>
    <p>
      Abrí el mercado colombiano de Acceso y, año y medio después, dirigía la operación: 40
      personas y decenas de clientes. En España fui CMO al frente de un equipo de ventas con una
      cartera de más de 700 clientes, 15 del Ibex.
    </p>
    <p>
      Después dirigí la región Andina de ISPD, donde llegamos a ser la tercera agencia de medios
      independiente del país, y la cuenta de PepsiCo Foods en Colombia, Perú y Ecuador: más de 40
      marcas.
    </p>
    <p>
      En mi última etapa creé la división Tech de Rebold Communications y arranqué la modernización
      de la plataforma con IA, el mayor plan de inversión tecnológica de la compañía en veinte
      años.
    </p>
    <p>
      Fui coautor de <em>Medición y evaluación para la excelencia en la comunicación</em> (Rebold,
      2019), con la revisión técnica del equipo.
    </p>
    <figure className="rv-figure">
      <img
        src="/alejo-des.jpg"
        alt="Alejo Moreno en el Blue Stage del Digital Enterprise Show"
        loading="lazy"
      />
      <figcaption>
        <b>Fig. 02</b> — Digital Enterprise Show · Blue Stage
      </figcaption>
    </figure>
  </>
);

const MapaExpansion = () => (
  <svg
    className="rv-map-svg"
    viewBox="0 0 1000 560"
    role="img"
    aria-labelledby="mapa-expansion-title"
  >
    <title id="mapa-expansion-title">
      Mapa de expansión de Colombian Passport: de Colombia a España, con Panamá en expansión
    </title>

    {/* Retícula cartográfica */}
    <g className="rv-map-grid" aria-hidden="true">
      {[96, 196, 296, 396, 496].map((y) => (
        <line key={y} x1="24" y1={y} x2="976" y2={y} />
      ))}
      {[110, 260, 410, 560, 710, 860].map((x) => (
        <line key={x} x1={x} y1="24" x2={x} y2="536" />
      ))}
    </g>

    {/* Ruta */}
    <path className="rv-map-route" d="M 164 452 C 192 414, 208 376, 236 338" />
    <path className="rv-map-route" d="M 236 338 C 340 210, 520 92, 792 128" />

    {/* Marcas de ciudad */}
    <g aria-hidden="true">
      {/* Colombia — origen */}
      <circle cx="164" cy="452" r="13" fill="var(--rv-cream-b)" stroke="var(--rv-ink)" strokeWidth="1.6" />
      <circle cx="164" cy="452" r="4.5" fill="var(--rv-ink)" />
      {/* Panamá — en expansión */}
      <circle
        cx="236"
        cy="338"
        r="22"
        fill="none"
        stroke="var(--rv-accent)"
        strokeWidth="1.4"
        strokeDasharray="3 6"
        opacity="0.55"
      />
      <circle cx="236" cy="338" r="11" fill="var(--rv-cream-b)" stroke="var(--rv-accent)" strokeWidth="1.6" />
      <circle cx="236" cy="338" r="4.5" fill="var(--rv-accent)" />
      {/* España — hoy */}
      <circle cx="792" cy="128" r="22" fill="none" stroke="var(--rv-accent)" strokeWidth="1.4" opacity="0.45" />
      <circle cx="792" cy="128" r="12" fill="var(--rv-accent)" />
      <circle cx="792" cy="128" r="4.8" fill="var(--rv-cream-b)" />
    </g>

    {/* Rótulos */}
    <text x="40" y="46" className="rv-map-kicker">
      Ruta de expansión
    </text>
    <text x="754" y="78" textAnchor="end" className="rv-map-city">
      España
    </text>
    <text x="754" y="106" textAnchor="end" className="rv-map-sub">
      Lugo, Galicia
    </text>
    <text x="270" y="348" className="rv-map-city">
      Panamá
    </text>
    <text x="270" y="378" className="rv-map-sub">
      En expansión
    </text>
    <text x="200" y="452" className="rv-map-city">
      Colombia
    </text>
    <text x="200" y="482" className="rv-map-sub">
      Donde empezó
    </text>

    {/* Norte */}
    <g className="rv-map-compass" aria-hidden="true">
      <line x1="942" y1="92" x2="942" y2="46" />
      <path d="M 934 56 L 942 42 L 950 56" />
      <text x="942" y="112" textAnchor="middle" className="rv-map-n">
        N
      </text>
    </g>
  </svg>
);

export default function QuienSoy() {
  return (
    <div className="rv-home min-h-screen">
      <Nav />

      <header className="rv-cover">
        <div className="rv-cover-grid">
          <div className="rv-cover-copy">
            <h1 className="rv-rise rv-d1">
              No soy un consultor de IA.
              <em>Soy un empresario que dirige con ella.</em>
            </h1>
            <p className="rv-lead rv-rise rv-d2">
              Fundé una empresa de software y una agencia digital en 2003. Dirigí multinacionales
              con cientos de empleados y clientes. En 2024 lo dejé para volver a construir, con la
              experiencia y la IA. Colombian Passport pasó de <b>US$493</b> a <b>US$14.000</b> al
              mes con el sistema que hoy instalo en empresas de servicios.
            </p>
            <div className="rv-cta-row rv-rise rv-d3">
              <Link to="/agenda/" className="rv-pill">
                Hablemos 30 minutos
                <span className="rv-pill-arr" aria-hidden="true">
                  <ArrowRight size={17} strokeWidth={2} />
                </span>
              </Link>
              <Link to="/frontier-firms/" className="rv-link-cream">
                Ver el método ↗
              </Link>
            </div>

            <div className="rv-cover-proof rv-rise rv-d4">
              {PROOF.map(([value, label]) => (
                <div key={label}>
                  <div className="v">{value}</div>
                  <div className="l">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rv-cover-visual">
            <div className="rv-photo-wrap">
              <img
                src="/alejo-retrato.jpg"
                alt="Alejo Moreno"
                width="1024"
                height="1280"
                fetchpriority="high"
              />
            </div>
            <div className="rv-shade" aria-hidden="true" />
            <div className="rv-cap">
              <span className="rv-cap-links">
                <a
                  href="https://www.linkedin.com/in/alejomoreno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Alejo Moreno"
                >
                  <Linkedin size={12} /> linkedin.com/in/alejomoreno
                </a>
                <a
                  href="https://x.com/alejomoreno"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X de Alejo Moreno"
                >
                  <XLogo size={11} /> x.com/alejomoreno
                </a>
              </span>
              <span className="rv-cap-place">Lugo, 2026</span>
            </div>
          </div>
        </div>
      </header>

      <main className="rv-article">
        <section className="rv-section rv-moment">
          <div className="rv-wrap">
            <div className="rv-kicker-row">
              <span className="a">01 — El momento</span>
            </div>
            <p className="rv-moment-lead">
              En octubre de 2024 dejé la dirección de una compañía de más de 100 personas.{' '}
              <em>Era el momento.</em>
            </p>
            <div className="rv-moment-body">
              <p>
                Trece años dirigiendo empresas de otros me habían dado la seguridad de un cargo y un
                sueldo. La IA me dio la oportunidad de volver a crear algo mío, para mí y para mi
                familia.
              </p>
              <p>
                Tenía las herramientas que me habían faltado en mis primeros emprendimientos. Con
                Camila, mi mujer, construimos Colombian Passport desde casa.
              </p>
            </div>
          </div>
        </section>

        <section className="rv-section rv-stages">
          <div className="rv-wrap">
            <div className="rv-kicker-row">
              <span className="a">02 — Tres etapas</span>
              <span className="b">Construí · Dirigí · Aplico</span>
            </div>

            <div className="rv-stages-list">
              <div className="rv-stage">
                <div>
                  <span className="rv-stage-years">2003—2012</span>
                  <h2 className="rv-stage-title">Construí</h2>
                </div>
                <div className="rv-stage-body">{STAGE_1}</div>
              </div>

              <div className="rv-stage">
                <div>
                  <span className="rv-stage-years">2012—2024</span>
                  <h2 className="rv-stage-title">Dirigí</h2>
                </div>
                <div className="rv-stage-body">{STAGE_2}</div>
              </div>

              <div className="rv-stage">
                <div>
                  <span className="rv-stage-years">2024—hoy</span>
                  <h2 className="rv-stage-title">Aplico</h2>
                </div>
                <div className="rv-stage-body">
                  <p>
                    Construí el sistema de Colombian Passport: de US$493 al mes a US$14.000 en dos
                    años. Son dos abogadas: Camila en la dirección y el servicio al cliente, y
                    Mariangela en la operación. Hoy la firma se expande a España y Panamá. Y fundé
                    alejomoreno.ai para hacer lo mismo con otros negocios.
                  </p>
                  <figure className="rv-figure rv-map-figure">
                    <div className="rv-map-plate">
                      <MapaExpansion />
                    </div>
                    <figcaption>
                      <b>Fig. 03</b> — Colombian Passport: de Colombia a España, con Panamá en
                      expansión.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rv-band">
          <div className="rv-wrap">
            <div className="rv-kicker-row">
              <span className="a">03 — La prueba</span>
              <span className="b">Colombian Passport · 2024—2026</span>
            </div>
            <div className="rv-band-grid">
              <div>
                <div className="v">US$493</div>
                <div className="l">Oct 2024</div>
              </div>
              <div>
                <div className="v">US$14.000</div>
                <div className="l">Oct 2026</div>
              </div>
              <div>
                <div className="v">US$159.284</div>
                <div className="l">Acumulado 24 meses</div>
              </div>
              <div>
                <div className="v">18 → 64</div>
                <div className="l">Casos por persona/mes</div>
              </div>
            </div>
            <div className="rv-band-foot">
              <p className="rv-band-note">
                Colombian Passport. Dos abogadas: Camila en la dirección y el servicio al cliente, y
                Mariangela en la operación.
              </p>
              <Link to="/frontier-firms/#caso" className="rv-band-link">
                Ver el caso completo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="rv-section rv-learn">
          <div className="rv-wrap rv-learn-grid">
            <div>
              <div className="rv-learn-head">
                <span className="a">04 — Lo que aprendí</span>
                <span className="b">Cuatro ideas</span>
              </div>
              <ol className="rv-list">
                {LESSONS.map((t, i) => (
                  <li key={t}>
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <p>{t}</p>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="rv-card">
              <div className="k">Cómo trabajo</div>
              <ul>
                {HOW_I_WORK.map((t) => (
                  <li key={t}>
                    <span className="rv-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="rv-section rv-outside">
          <div className="rv-wrap rv-outside-grid">
            <figure className="rv-figure">
              <img
                src="/alejo-atardecer.jpg"
                alt="Alejo Moreno con Violeta, Simón y Mateo en casa"
                loading="lazy"
              />
              <figcaption>
                <b>Fig. 04</b> — Violeta, Simón y Mateo. La energía para seguir creciendo.
              </figcaption>
            </figure>
            <div className="rv-outside-copy">
              <span className="k">Fuera del trabajo</span>
              <p className="lead">Vivo en Galicia con Camila y nuestros tres hijos.</p>
              <p>
                Sigo montando campañas y escribiendo código cuando hace falta. Es la parte del
                trabajo que más me gusta y la que me mantiene honesto: si algo no funciona, lo veo
                en primera persona.
              </p>
            </div>
          </div>
        </section>

        <section className="rv-section rv-cta">
          <div className="rv-wrap rv-cta-inner">
            <span className="rv-kicker">Empieza por el test</span>
            <p className="rv-cta-quote">
              No construí un negocio para trabajar menos.{' '}
              <span className="mark">
                Lo construí para poder vivir donde quiero y estar en las tardes de mis hijos.
              </span>
            </p>
            <p className="rv-cta-body">
              Si hoy tu negocio te necesita para funcionar, ese es el trabajo que queda. Empieza por
              saber cuánto te cuesta.
            </p>
            <div className="rv-cta-actions">
              <Link to="/frontier-firms/#test" className="rv-pill rv-pill--ink">
                Hacer el test
                <span className="rv-pill-arr" aria-hidden="true">
                  <ArrowRight size={17} strokeWidth={2} />
                </span>
              </Link>
            </div>
            <p className="rv-cta-note">12 afirmaciones. 2 minutos. Sin registro.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
