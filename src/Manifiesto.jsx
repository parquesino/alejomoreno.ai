import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import Nav from './Nav';

const THESES = [
  {
    t: 'Un negocio que depende de una persona no es un negocio. Es un empleo con clientes.',
    d: 'Puede facturar. Puede tener equipo. Puede ir bien. Pero si se para cuando el fundador se va una semana, no es una empresa: es la agenda de alguien con logotipo.',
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

const REJECT = [
  ['El prompt como estrategia', 'Saber hablarle a un modelo no es saber cómo funciona un negocio.'],
  ['El agente suelto', 'Un empleado brillante sin contexto, al que además nadie supervisa.'],
  ['La consultoría que entrega un PDF', 'Un diagnóstico sin construcción es una factura con buena letra.'],
  ['Automatizar el caos', 'Si el proceso está mal, automatizarlo solo lo hace más rápido de empeorar.'],
  ['El proveedor que te hace dependiente', 'Si no puedes prescindir de él, no te vendió un sistema: te vendió una suscripción a su criterio.'],
  ['La palabra "transformación digital"', 'Nadie sabe qué significa y todos la usan para no comprometerse a nada.'],
];

export default function Manifiesto() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-3xl relative">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
            Manifiesto
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mt-6 mb-6 leading-[1.05]">
            Negocios que
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              funcionan sin ti.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
            Diez tesis sobre por qué la mayoría de los negocios pequeños no son negocios, y qué
            hace falta para que lo sean.
          </p>
          <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
            <span>Alejo Moreno</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span>Diciembre 2026</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span>8 minutos</span>
          </div>
        </div>
      </header>

      {/* INTRO */}
      <article className="pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-serif">
            <p>
              Durante trece años dirigí empresas donde el conocimiento estaba escrito y los
              procesos sobrevivían a las personas. Cuando me fui, las cosas siguieron funcionando
              sin mí. Eso era normal allí.
            </p>
            <p>
              Después construí lo mío, y descubrí lo contrario: la mayoría de los negocios pequeños
              no funcionan así. Funcionan porque una persona está delante. Si esa persona
              desaparece una semana, el negocio se para.
            </p>
            <p className="text-white">
              Este manifiesto es lo que creo después de haber visto las dos orillas.
            </p>
          </div>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* TESIS */}
          <div className="space-y-14">
            {THESES.map((item, i) => (
              <div key={item.t} className="grid grid-cols-[auto,1fr] gap-6 md:gap-8">
                <div className="text-4xl md:text-5xl font-bold text-cyan-500/30 font-serif leading-none pt-1">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-3 leading-snug font-serif">
                    {item.t}
                  </h2>
                  <p className="text-gray-400 leading-relaxed font-serif">{item.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* RECHAZAMOS */}
          <div>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Lo que rechazamos
            </span>
            <div className="mt-8 space-y-6">
              {REJECT.map(([t, d]) => (
                <div key={t} className="flex items-start gap-4">
                  <XCircle size={20} className="text-gray-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-white mb-1">{t}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* PROMESAS */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-7 rounded-2xl border border-cyan-500/25 bg-cyan-500/5">
              <h3 className="font-bold text-white mb-4">Lo que prometemos</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {[
                  'Un negocio que funciona sin ti en la operación',
                  'Procesos, datos y decisiones documentados',
                  'Tecnología propia, no alquilada',
                  'Que el sistema quede en tus manos',
                  'Decirte que no cuando no te conviene',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-7 rounded-2xl border border-white/10 bg-slate-900/50">
              <h3 className="font-bold text-white mb-4">Lo que no prometemos</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  'Facturación garantizada',
                  'Que la IA sustituya a las personas',
                  'Resultados en dos semanas',
                  'Trabajar con quien no puede decidir solo',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <XCircle size={16} className="text-gray-600 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* CÓMO SE VE */}
          <div>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">
              Cómo se ve un Negocio Predecible
            </span>
            <ol className="mt-8 space-y-4">
              {[
                'Puedes explicar en cinco pasos cómo va un cliente desde que pregunta hasta que paga.',
                'Todos los casos del mismo tipo se ejecutan igual.',
                'Hay una única fuente de verdad.',
                'Cada rol sabe qué decide y hasta dónde llega.',
                'Puedes estar un mes fuera y el negocio sigue facturando.',
                'La IA hace el trabajo de pensar y las reglas hacen el trabajo de ejecutar.',
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4 text-gray-300 font-serif leading-relaxed">
                  <span className="text-cyan-400 font-bold shrink-0">{i + 1}.</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>

          <div className="my-16 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* INVITACIÓN */}
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 font-serif leading-snug">
              Si has llegado hasta aquí, probablemente tu negocio depende de ti más de lo que te
              gustaría.
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto">
              No te voy a decir que sea fácil. Te voy a decir que tiene solución, y que empieza por
              mirar lo que nadie quiere mirar: dónde se rompe, quién decide qué, y qué pasa cuando
              tú no estás.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold transition-all"
            >
              Hacer el test: ¿tu despacho funciona sin ti? <ArrowRight size={20} />
            </Link>
            <p className="mt-6 text-sm text-gray-500">
              12 preguntas. 3 minutos. Resultado inmediato.
            </p>
          </div>
        </div>
      </article>

      <footer className="border-t border-white/5 py-10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 ALEJO MORENO.ai · Negocios Predecibles</p>
          <div className="flex items-center gap-6">
            <Link to="/servicios" className="hover:text-cyan-400">Servicios</Link>
            <a href="mailto:alejo@alejomoreno.ai" className="hover:text-cyan-400">
              alejo@alejomoreno.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
