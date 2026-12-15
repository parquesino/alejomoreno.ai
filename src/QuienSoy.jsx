import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Linkedin } from 'lucide-react';
import XLogo from './XLogo';
import Nav from './Nav';
import Footer from './Footer';

const Stage = ({ years, title, children }) => (
  <div className="grid md:grid-cols-[160px,1fr] gap-4 md:gap-10">
    <div className="pt-1">
      <span className="text-sm font-bold text-cyan-400 tracking-wider">{years}</span>
    </div>
    <div>
      <h3 className="text-xl md:text-2xl font-bold text-white mb-4 font-serif">{title}</h3>
      <div className="space-y-4 text-gray-400 leading-relaxed font-serif">{children}</div>
    </div>
  </div>
);

export default function QuienSoy() {
  return (
    <div className="tema-editorial min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-6xl relative">
          <div className="grid lg:grid-cols-[1.15fr,0.85fr] gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
                Alejo Moreno · Empresario y arquitecto de Frontier Firms
              </span>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white tracking-tight mt-6 mb-6 leading-[1.05]">
                No soy un consultor de IA.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
                  Soy un empresario que dirige con ella.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-serif">
                Fundé una empresa de software en 2003. Dirigí una compañía de más de 100 personas.
                En 2024 lo dejé para construir, con mi mujer, una de dos. Colombian Passport pasó de
                US$493 a US$14.000 al mes con el sistema que hoy instalo en empresas de servicios.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8">
                <Link
                  to="/agenda"
                  className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-7 py-4 rounded-full font-bold text-base md:text-lg transition-all shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
                >
                  Hablemos 30 minutos <ArrowRight size={20} />
                </Link>
                <Link
                  to="/frontier-firms"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/15 hover:border-cyan-500/50 text-white font-bold transition-all"
                >
                  Ver el método
                </Link>
              </div>

              <div className="mt-9 pt-6 border-t border-white/10 grid grid-cols-3 gap-3 max-w-lg">
                {[
                  ['US$159.284', 'Acumulado en 24 meses'],
                  ['64', 'Casos por persona al mes'],
                  ['90', 'Automatizaciones en producción'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-base sm:text-lg md:text-2xl font-bold text-white whitespace-nowrap">
                      {value}
                    </div>
                    <div className="text-[0.65rem] md:text-xs text-gray-500 mt-1 uppercase tracking-wider leading-snug">
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-7">
                <a
                  href="https://www.linkedin.com/in/alejomoreno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Linkedin size={16} /> linkedin.com/in/alejomoreno
                </a>
                <a
                  href="https://x.com/alejomoreno"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <XLogo size={14} /> x.com/alejomoreno
                </a>
              </div>
            </div>

            <div className="relative max-w-sm mx-auto lg:max-w-none w-full">
              <div className="absolute -inset-4 bg-cyan-500/10 blur-2xl rounded-full" />
              <img
                src="/alejo-retrato.jpg"
                alt="Alejo Moreno"
                className="relative w-full aspect-[4/5] object-cover object-top rounded-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      </header>

      <article className="pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* EL MOMENTO */}
          <section className="space-y-6 text-lg text-gray-300 leading-relaxed font-serif">
            <p>En octubre de 2024 dejé la dirección de Rebold. No fue un burnout. Era el momento.</p>
            <p>
              Tenía las herramientas que me habían faltado en mis primeros emprendimientos, y
              necesitaba tiempo para entender qué estaba pasando de verdad con la IA, más allá del
              ruido.
            </p>
            <p className="text-white">Con Camila, mi mujer, construimos Colombian Passport desde casa.</p>
          </section>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* TRES ETAPAS */}
          <section className="space-y-14">
            <Stage years="2003–2012" title="Construí">
              <p>
                Fundé Laprog Software en Colombia y dirigí la compañía durante siete años: productos
                propios, un carrito de compras y portales de Gobierno en Línea. Después creé Digital
                Brand para resolver una necesidad de marketing digital que no encontrábamos fuera.
              </p>
              <p>
                En Celmedia dirigí I+D y construí "Conversemos", la estrategia con la que Acción
                Social atendía a sus ciudadanos por teléfono móvil. Fue finalista en los premios
                excelGEL 2011 del Ministerio TIC y recibió una mención de la Organización de Estados
                Americanos.
              </p>
              <figure className="pt-2">
                <img
                  src="/alejo-laprog.jpg"
                  alt="Primera oficina de Laprog Software"
                  className="w-full rounded-xl border border-white/10 object-cover grayscale"
                />
                <figcaption className="mt-3 text-xs text-gray-500 not-italic font-sans">
                  Laprog · Colombia · 2003–2010
                </figcaption>
              </figure>
            </Stage>

            <Stage years="2012–2024" title="Dirigí">
              <p>
                Monté el área comercial de Clickidea y la dejé con clientes en hoteles, aire
                acondicionado, baños portátiles, cultivos de palma, retail y laboratorios.
              </p>
              <p>
                Abrí el mercado colombiano de Acceso y, año y medio después, dirigía la operación:
                40 personas y decenas de clientes. En España fui CMO: reordené la oferta de más de
                100 productos a 16 servicios y subí un 60% la facturación en las 15 cuentas clave
                del Ibex.
              </p>
              <p>
                Después dirigí la región Andina de Rebold, donde llegamos a ser la tercera agencia
                de medios independiente del país, y la cuenta de PepsiCo Foods en Colombia, Perú y
                Ecuador: más de 40 marcas y un equipo de 16 personas solo para esa cuenta.
              </p>
              <p>
                En mi última etapa creé la división Tech de Rebold Communications y arranqué la
                modernización de la plataforma con IA, el mayor plan de inversión tecnológica de la
                compañía en veinte años.
              </p>
              <p>
                Escribí <em>Medición y evaluación para la excelencia en la comunicación</em> (Rebold,
                2019).
              </p>
              <figure className="pt-2">
                <img
                  src="/alejo-des.jpg"
                  alt="Alejo Moreno en el Blue Stage del Digital Enterprise Show"
                  className="w-full rounded-xl border border-white/10 object-cover"
                />
                <figcaption className="mt-3 text-xs text-gray-500 not-italic font-sans">
                  Digital Enterprise Show · Blue Stage
                </figcaption>
              </figure>
            </Stage>

            <Stage years="2024–hoy" title="Aplico">
              <p>
                Construí el sistema de Colombian Passport: de US$493 al mes a US$14.000 en dos años,
                con dos abogadas: una en la dirección y el servicio al cliente, y otra en la
                operación. Y fundé alejomoreno.ai para hacer lo mismo con
                otros negocios.
              </p>
            </Stage>
          </section>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* PRUEBA */}
          <section>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              La prueba
            </span>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                ['US$493', 'Oct 2024'],
                ['US$14.000', 'Oct 2026'],
                ['US$159.284', 'Acumulado 24 meses'],
                ['18 → 64', 'Casos por persona/mes'],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="text-2xl md:text-3xl font-bold text-white">{value}</div>
                  <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Colombian Passport. Con dos abogadas: una en la dirección y el servicio al cliente, y
              otra en la operación.
            </p>
          </section>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* LO QUE APRENDÍ */}
          <section>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Lo que aprendí
            </span>
            <ol className="mt-8 space-y-4">
              {[
                'La IA no arregla un negocio desordenado. Lo acelera.',
                'Lo que se repite se resuelve con reglas. Lo que requiere criterio, con IA.',
                'Primero el orden. Después el sistema. Después la IA.',
                'La tecnología debe ser del cliente, no alquilada.',
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4 text-gray-300 font-serif leading-relaxed">
                  <span className="text-cyan-400 font-bold shrink-0">{i + 1}.</span>
                  {t}
                </li>
              ))}
            </ol>
          </section>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* CÓMO TRABAJO */}
          <section>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Cómo trabajo
            </span>
            <ul className="mt-8 space-y-4">
              {[
                'No vendo horas: vendo sistemas que se quedan.',
                'Si en el diagnóstico veo que no te sirve, te lo digo.',
                'El sistema se documenta y queda en tus manos.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 size={18} className="text-cyan-400 shrink-0 mt-1" />
                  <span className="font-serif leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* FUERA DEL TRABAJO */}
          <section className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed font-serif">
              <span className="block text-xs font-bold tracking-[0.25em] uppercase text-cyan-400 mb-4">
                Fuera del trabajo
              </span>
              <p>Vivo en Galicia con Camila y nuestros tres hijos.</p>
              <p>
                Sigo montando campañas y escribiendo código cuando hace falta. Es la parte del trabajo
                que más me gusta y la que me mantiene honesto: si algo no funciona, lo veo en primera
                persona.
              </p>
            </div>
            <figure>
              <img
                src="/alejo-atardecer.jpg"
                alt="Alejo Moreno con Violeta, Simón y Mateo en casa"
                className="w-full rounded-xl border border-white/10 object-cover"
              />
              <figcaption className="mt-3 text-xs text-gray-500 not-italic font-sans">
                Violeta, Simón y Mateo. La energía para seguir creciendo.
              </figcaption>
            </figure>
          </section>

          {/* CTA */}
          <div className="mt-20 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 font-serif leading-snug">
              No construí un negocio para trabajar menos.
              <br />
              Lo construí para poder vivir donde quiero y estar en las tardes de mis hijos.
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              Si hoy tu negocio te necesita para funcionar, ese es el trabajo que queda. Empieza por
              saber cuánto te cuesta.
            </p>
            <Link
              to="/frontier-firms#test"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold transition-all"
            >
              Hacer el test <ArrowRight size={20} />
            </Link>
            <p className="mt-6 text-sm text-gray-500">12 afirmaciones. 2 minutos. Sin registro.</p>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
