import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './Home';
import AIOProposal from './AIOProposal';
import ExitProposal from './ExitProposal';
import AgencyProposal from './AgencyProposal';
import ColombianPassportCase from './ColombianPassportCase';
import EstrategiaAYR from './EstrategiaAYR'; // Importamos la nueva propuesta
import EstrategiaKalacibi from './EstrategiaKalacibi';
import EstrategiaEncimera from './EstrategiaEncimera';
import EstrategiaBrujeria from './EstrategiaBrujeria';
import EstrategiaConstructoras from './EstrategiaConstructoras';
import NegociosPredecibles from './NegociosPredecibles';
import Servicios from './Servicios';
import Manifiesto from './Manifiesto';
import QuienSoy from './QuienSoy';
import Blog from './Blog';
import BlogPost from './BlogPost';
import Agenda from './Agenda';
import NotFound from './NotFound';

// Wrapper para hacer scroll al inicio (o a la sección con hash) cada vez que cambia la ruta
const ScrollToTopWrapper = () => {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      const target = decodeURIComponent(hash.slice(1));
      let cancelled = false;
      let interacted = false;
      const stop = () => {
        interacted = true;
      };
      const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
      events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));

      // Primero de inmediato para no enseñar la portada; después, cuando las
      // fuentes y las imágenes ya han asentado el alto de la página.
      const scroll = () => {
        if (cancelled || interacted) return;
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      };
      scroll();
      const raf = requestAnimationFrame(() => requestAnimationFrame(scroll));
      const timers = [400, 1400].map((ms) => setTimeout(scroll, ms));
      window.addEventListener('load', scroll, { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(scroll);

      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
        timers.forEach(clearTimeout);
        window.removeEventListener('load', scroll);
        events.forEach((e) => window.removeEventListener(e, stop));
      };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTopWrapper />
      <Routes>
        <Route path="/" element={<QuienSoy />} />
        <Route path="/frontier-firms" element={<NegociosPredecibles />} />
        <Route path="/inicio-anterior" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/manifiesto" element={<Manifiesto />} />
        <Route path="/quien-soy" element={<Navigate to="/" replace />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/propuesta-aio" element={<AIOProposal />} />
        <Route path="/mentoria-exit" element={<ExitProposal />} />
        <Route path="/fractional-ai" element={<AgencyProposal />} />
        <Route path="/caso-colombian-passport" element={<ColombianPassportCase />} />
        
        {/* Nueva ruta para la propuesta de AYR */}
        <Route path="/estrategia-ayr" element={<EstrategiaAYR />} />
        <Route path="/estrategia-kalacibi" element={<EstrategiaKalacibi />} />
        <Route path="/estrategia-encimera" element={<EstrategiaEncimera />} />
        <Route path="/estrategia-brujeria" element={<EstrategiaBrujeria />} />
        <Route path="/estrategia-constructoras" element={<EstrategiaConstructoras />} />
        <Route path="/cimientos" element={<NegociosPredecibles />} />
        <Route path="/negocios-predecibles" element={<NegociosPredecibles />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
