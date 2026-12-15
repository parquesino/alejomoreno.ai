import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import Nav from './Nav';
import Footer from './Footer';
import { ArrowLink } from './components/Rv';

const CALENDAR_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1ejcq_xy6nvJEWG3HDYQn9Jt3zrglOzl9XfMq-Gxy6fwmlGx79fUsoDEXpIYoXEjq_y_Lvbo6n?gv=true';

export default function Agenda() {
  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead rv-masthead--compact">
        <div className="rv-wrap rv-masthead-inner">
          <p className="rv-masthead-kicker">Llamada de encaje · 30 minutos</p>
          <h1>
            30 minutos para ver
            <em>si encajamos.</em>
          </h1>
          <p className="rv-masthead-lead">
            No es una llamada de ventas. Es para entender tu negocio y decirte si soy la persona
            adecuada. Si no lo soy, te lo digo en la llamada.
          </p>
        </div>
      </header>

      <main className="rv-agenda-body">
        <div className="rv-wrap">
          <div className="rv-agenda-cols">
            <div className="rv-card rv-agenda-card">
              <h2>Qué pasa en la llamada</h2>
              <ul className="rv-agenda-list">
                {[
                  'Me cuentas qué has intentado con IA y qué no funcionó.',
                  'Vemos si tu negocio es del tipo que puedo ayudar.',
                  'Te digo el siguiente paso, encaje o no.',
                ].map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rv-agenda-no">
              <h2>Qué no es</h2>
              <ul className="rv-agenda-list">
                {[
                  'No es un diagnóstico: no hay documento ni análisis profundo.',
                  'No es una demo de herramientas.',
                  'No es una llamada para convencerte de nada.',
                ].map((t) => (
                  <li key={t}>
                    <XCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rv-calendar">
            <iframe
              src={CALENDAR_URL}
              width="100%"
              height="640"
              frameBorder="0"
              title="Reservar llamada de 30 minutos"
            />
          </div>
          <p className="rv-calendar-note">
            ¿No carga el calendario?{' '}
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
              Ábrelo en una pestaña nueva
            </a>
            .
          </p>

          <div className="rv-agenda-note">
            <p className="lead">Los 5 primeros diagnósticos de esta etapa son gratuitos.</p>
            <p className="small">
              Si después de la llamada encajamos, el siguiente paso es el Diagnóstico. A cambio de la
              gratuidad, te pido que me dejes documentar el resultado como caso.
            </p>
          </div>

          <div className="rv-agenda-extra">
            <ArrowLink to="/frontier-firms/#test">Prefiero empezar por el test</ArrowLink>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
