import React from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { ArrowLink } from './components/Rv';

export default function NotFound() {
  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead rv-masthead--compact">
        <div className="rv-wrap rv-masthead-inner">
          <p className="rv-masthead-kicker">Error 404</p>
          <h1>
            Esta página no existe.
            <em>Tu empresa sí.</em>
          </h1>
          <p className="rv-masthead-lead">
            El enlace que has seguido está roto o la página cambió de sitio. Nada grave: empieza por
            donde empieza todo el mundo.
          </p>
        </div>
      </header>

      <main className="rv-notfound">
        <div className="rv-wrap">
          <div className="rv-notfound-grid">
            <div className="rv-notfound-links">
              <ArrowLink to="/">Volver al inicio</ArrowLink>
              <ArrowLink to="/frontier-firms/">Ver el método</ArrowLink>
              <ArrowLink to="/frontier-firms/#test">Hacer el test</ArrowLink>
              <ArrowLink to="/blog/">Leer el blog</ArrowLink>
            </div>

            <aside className="rv-notfound-aside">
              <p className="k">¿Buscabas algo concreto?</p>
              <p>
                Escríbeme y te paso el enlace. Contestan personas, no un formulario.
              </p>
              <a href="mailto:alejo@alejomoreno.ai">alejo@alejomoreno.ai</a>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
