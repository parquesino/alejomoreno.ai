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
    <figure className="rv-figure">
      <img
        src="/alejo-laprog.jpg"
        alt="Primera oficina de Laprog Software"
        loading="lazy"
      />
      <figcaption>
        <b>Fig. 01</b> — Laprog · Colombia · 2003—2010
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
      personas y decenas de clientes. En España fui CMO: reordené la oferta de más de 100
      productos a 16 servicios y subí un 60% la facturación en las 15 cuentas clave del Ibex.
    </p>
    <p>
      Después dirigí la región Andina de Rebold, donde llegamos a ser la tercera agencia de medios
      independiente del país, y la cuenta de PepsiCo Foods en Colombia, Perú y Ecuador: más de 40
      marcas y un equipo de 16 personas solo para esa cuenta.
    </p>
    <p>
      En mi última etapa creé la división Tech de Rebold Communications y arranqué la modernización
      de la plataforma con IA, el mayor plan de inversión tecnológica de la compañía en veinte
      años.
    </p>
    <p>
      Escribí <em>Medición y evaluación para la excelencia en la comunicación</em> (Rebold, 2019).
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

export default function QuienSoy() {
  return (
    <div className="rv-home min-h-screen">
      <Nav variant="revista" />

      <header className="rv-cover">
        <div className="rv-cover-grid">
          <div className="rv-cover-copy">
            <p className="rv-kicker rv-rise">Perfil · Nº 01 — 2026</p>
            <h1 className="rv-rise rv-d1">
              No soy un consultor de IA.
              <em>Soy un empresario que dirige con ella.</em>
            </h1>
            <p className="rv-lead rv-rise rv-d2">
              Fundé una empresa de software en 2003. Dirigí una compañía de más de 100 personas.
              En 2024 lo dejé para construir, con mi mujer, una de dos. Colombian Passport pasó de{' '}
              <b>US$493</b> a <b>US$14.000</b> al mes con el sistema que hoy instalo en empresas de
              servicios.
            </p>
            <div className="rv-cta-row rv-rise rv-d3">
              <Link to="/agenda" className="rv-pill">
                Hablemos 30 minutos
                <span className="rv-pill-arr" aria-hidden="true">
                  <ArrowRight size={17} strokeWidth={2} />
                </span>
              </Link>
              <Link to="/frontier-firms" className="rv-link-cream">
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
            <div className="rv-tag">Empresario · Arquitecto</div>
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
              <span className="b">Lugo, Galicia</span>
            </div>
            <p className="rv-moment-lead">
              En octubre de 2024 dejé la dirección de Rebold. <em>Era el momento.</em>
            </p>
            <div className="rv-moment-body">
              <p>
                Tenía las herramientas que me habían faltado en mis primeros emprendimientos, y
                necesitaba tiempo para entender qué estaba pasando de verdad con la IA, más allá del
                ruido.
              </p>
              <p>Con Camila, mi mujer, construimos Colombian Passport desde casa.</p>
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
                    años, con dos abogadas: una en la dirección y el servicio al cliente, y otra en
                    la operación. Y fundé alejomoreno.ai para hacer lo mismo con otros negocios.
                  </p>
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
            <p className="rv-band-note">
              Colombian Passport. Con dos abogadas: una en la dirección y el servicio al cliente, y
              otra en la operación.
            </p>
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
                <b>Fig. 03</b> — Violeta, Simón y Mateo. La energía para seguir creciendo.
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
              <Link to="/frontier-firms#test" className="rv-pill rv-pill--ink">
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

      <Footer variant="revista" />
    </div>
  );
}
