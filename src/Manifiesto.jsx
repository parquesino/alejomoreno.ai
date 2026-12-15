import React from 'react';
import { XCircle } from 'lucide-react';
import Nav from './Nav';
import Footer from './Footer';
import { PillLink } from './components/Rv';

const THESES = [
  {
    t: 'Un negocio que depende de una persona no es un negocio. Es un empleo con clientes.',
    d: 'Puede facturar. Puede tener equipo. Puede ir bien. Pero si cada cliente nuevo depende de que el fundador esté delante, el negocio tiene el tamaño de una persona: el suyo.',
  },
  {
    t: 'La IA no arregla el desorden. Lo acelera.',
    d: 'Es la frase que más repito y la que menos se cree. Si el negocio está desordenado, la IA no lo ordena. Hace que el desorden llegue antes, más lejos y con mejor presentación.',
  },
  {
    t: 'El problema nunca fue la herramienta.',
    d: 'Llevas dos años probando modelos, agentes y automatizaciones. Cada uno funcionó lo suficiente para convencerte y falló lo suficiente para frustrarte. No falló la herramienta: nadie le había escrito las reglas del negocio.',
  },
  {
    t: 'Lo que se repite se resuelve con reglas, no con modelos.',
    d: 'Un modelo de lenguaje predice. No garantiza. Si un proceso tiene que salir igual todas las veces —un cobro, un plazo, un documento, una entrega— no lo pongas en manos de algo que improvisa.',
  },
  {
    t: 'La IA no puede llevar la operación crítica.',
    d: 'La IA es un becario brillante sin memoria. Excelente para pensar. Peligroso para ejecutar sin supervisión. La ejecución necesita determinismo; el pensamiento necesita curiosidad. No son lo mismo.',
  },
  {
    t: 'La IA pertenece al pensamiento.',
    d: 'Análisis. Investigación. Redacción. Estrategia. Planificación. Ahí la IA no compite con las reglas: compite con el tiempo que no tienes.',
  },
  {
    t: 'El orden es el producto.',
    d: 'Primero el orden. Después el sistema. Después la IA. Ese orden no es un eslogan de consultoría: es la única secuencia que funciona. Cada vez que alguien la invierte, aparece un cliente quejándose de que "la IA no sirve para nada".',
  },
  {
    t: 'Lo que no está documentado no es un sistema. Es una costumbre.',
    d: 'Si solo una persona sabe cómo se hace, no tienes un proceso: tienes un rehén. Y cuando esa persona se va de vacaciones, el rehén cobra.',
  },
  {
    t: 'La tecnología debe ser tuya.',
    d: 'Si tu negocio depende de la plataforma de otro, no eres dueño de tu negocio: eres inquilino. Las herramientas se alquilan. El sistema se construye.',
  },
  {
    t: 'El éxito no es que te necesiten.',
    d: 'Es que no te necesiten para operar y te sigan llamando para decidir. Eso no es ausencia: es dirección.',
  },
];

const PROMISES = [
  'Una empresa que crece sin depender de ti en la operación',
  'Procesos, datos y decisiones documentados',
  'Tecnología propia, no alquilada',
  'Que el sistema quede en tus manos',
  'Decirte que no cuando no te conviene',
];

const NO_PROMISES = [
  'Facturación garantizada',
  'Que la IA sustituya a las personas',
  'Resultados en dos semanas',
  'Trabajar con quien no puede decidir solo',
];

const FRONTIER_LOOK = [
  'Puedes explicar en cinco pasos cómo va un cliente desde que pregunta hasta que paga.',
  'Todos los servicios del mismo tipo se ejecutan igual.',
  'Hay una única fuente de verdad.',
  'Cada rol sabe qué decide y hasta dónde llega.',
  'Puedes estar un mes fuera y el negocio sigue facturando.',
  'La IA hace el trabajo de pensar y las reglas hacen el trabajo de ejecutar.',
];

export default function Manifiesto() {
  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead">
        <div className="rv-wrap rv-masthead-inner">
          <p className="rv-masthead-kicker">Manifiesto</p>
          <h1>
            Empresas que crecen
            <em>sin dejar de ser tuyas.</em>
          </h1>
          <p className="rv-masthead-lead">
            Diez tesis sobre por qué la mayoría de las empresas de servicios no escalan, y qué hace
            falta para que lo hagan.
          </p>
          <div className="rv-masthead-meta">
            <span>Alejo Moreno</span>
            <i />
            <span>Diciembre 2026</span>
            <i />
            <span>8 minutos</span>
          </div>
        </div>
      </header>

      <main>
        <article className="rv-manifiesto">
          <div className="rv-wrap">
            {/* INTRO */}
            <div className="rv-manifiesto-intro">
              <p>
                Durante trece años dirigí empresas donde el conocimiento estaba escrito y los
                procesos sobrevivían a las personas. Cuando me fui, las cosas siguieron funcionando
                sin mí. Eso era normal allí.
              </p>
              <p>
                Después construí lo mío, y descubrí lo contrario: la mayoría de las empresas de
                servicios no funcionan así. Funcionan porque una persona está delante. Y por eso no
                pueden crecer: cada cliente nuevo le pide más horas a la misma persona.
              </p>
              <p>Este manifiesto es lo que creo después de haber visto las dos orillas.</p>
            </div>

            {/* TESIS */}
            <div className="rv-thesis-list">
              {THESES.map((item, i) => (
                <section key={item.t} className="rv-thesis">
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <h2>{item.t}</h2>
                    <p>{item.d}</p>
                  </div>
                </section>
              ))}
            </div>

            {/* PROMESAS */}
            <div className="rv-promises">
              <div className="rv-card">
                <h3>Lo que prometemos</h3>
                <ul>
                  {PROMISES.map((t) => (
                    <li key={t}>
                      <span className="rv-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rv-no">
                <h3>Lo que no prometemos</h3>
                <ul>
                  {NO_PROMISES.map((t) => (
                    <li key={t}>
                      <XCircle size={16} aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CÓMO SE VE */}
            <section className="rv-see">
              <p className="rv-kicker">Cómo se ve una Frontier Firm</p>
              <ol className="rv-see-list">
                {FRONTIER_LOOK.map((t, i) => (
                  <li key={t}>
                    <span className="n">{i + 1}.</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* INVITACIÓN */}
            <section className="rv-invite">
              <h2>
                Si has llegado hasta aquí, probablemente tu negocio depende de ti más de lo que te
                gustaría.
              </h2>
              <p>
                No te voy a decir que sea fácil. Te voy a decir que tiene solución, y que empieza
                por mirar lo que nadie quiere mirar: dónde se rompe, quién decide qué, y qué pasa
                cuando tú no estás.
              </p>
              <PillLink to="/frontier-firms/#test" ink>
                Hacer el test: ¿puede tu empresa crecer sin romperse?
              </PillLink>
              <p className="rv-invite-note">12 afirmaciones. 2 minutos. Resultado inmediato.</p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
