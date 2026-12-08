import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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

// Wrapper para hacer scroll al inicio cada vez que cambia la ruta
const ScrollToTopWrapper = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTopWrapper />
      <Routes>
        <Route path="/" element={<NegociosPredecibles />} />
        <Route path="/inicio-anterior" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/manifiesto" element={<Manifiesto />} />
        <Route path="/quien-soy" element={<QuienSoy />} />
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
      </Routes>
    </Router>
  );
}

export default App;
