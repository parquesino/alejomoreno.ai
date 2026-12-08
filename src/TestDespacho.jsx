import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, RotateCcw, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '34655328878';

const BLOCKS = ['Proceso', 'Datos', 'Decisión', 'Dependencia'];

const QUESTIONS = [
  {
    block: 0,
    q: '¿Puedes describir en cinco pasos cómo va un cliente desde que pregunta hasta que paga?',
    options: ['No, cada caso es distinto', 'Más o menos, lo tengo en la cabeza', 'Sí, y está por escrito'],
  },
  {
    block: 0,
    q: '¿Todos los casos del mismo tipo se ejecutan igual?',
    options: [
      'No, depende de quién los lleve',
      'Hay una costumbre, pero cada uno lo hace a su manera',
      'Sí, hay un proceso definido y se respeta',
    ],
  },
  {
    block: 0,
    q: '¿Sabes en cualquier momento en qué etapa está cada caso, sin preguntar?',
    options: ['No, tengo que preguntar', 'Algunos sí, otros no', 'Sí, lo veo en un tablero o sistema'],
  },
  {
    block: 1,
    q: '¿Hay un único lugar donde vive la verdad del negocio: clientes, precios, estados?',
    options: ['No, está repartido', 'Hay un Excel que casi todos usan', 'Sí, una única fuente de verdad'],
  },
  {
    block: 1,
    q: '¿Sabes hoy cuánto margen deja cada servicio?',
    options: ['No tengo ni idea', 'Lo intuyo', 'Lo sé con números'],
  },
  {
    block: 1,
    q: 'La información de un cliente, ¿está en un solo sitio?',
    options: [
      'No: WhatsApp, correo, Drive, papeles',
      'Está en dos o tres sitios',
      'Está toda en el mismo expediente',
    ],
  },
  {
    block: 2,
    q: '¿Está claro qué decide cada persona sin consultarte?',
    options: [
      'No, todo me lo consultan a mí',
      'Más o menos',
      'Sí, cada rol sabe hasta dónde decide',
    ],
  },
  {
    block: 2,
    q: '¿Tus precios se fijan con una regla o según el día?',
    options: [
      'Según el día y el cliente',
      'Hay una referencia, pero se negocia mucho',
      'Hay una regla y se aplica',
    ],
  },
  {
    block: 2,
    q: 'Si entra un caso nuevo, ¿alguien sabe exactamente qué hacer sin ti?',
    options: ['No, tengo que estar', 'Alguien sabe, pero con dudas', 'Sí, el proceso arranca solo'],
  },
  {
    block: 3,
    q: '¿Podrías desaparecer 30 días y el negocio seguiría facturando?',
    options: ['No, se para', 'Bajaría mucho', 'Sí, seguiría funcionando'],
  },
  {
    block: 3,
    q: 'Si te enfermas una semana, ¿se paran las ventas o la entrega?',
    options: ['Sí, se paran', 'Se ralentizan', 'No, el equipo sigue'],
  },
  {
    block: 3,
    q: '¿Tu equipo te pregunta cosas que ya deberían estar escritas?',
    options: ['Todo el día', 'A veces', 'Casi nunca'],
  },
];

const BANDS = [
  {
    max: 6,
    title: 'El negocio eres tú',
    desc: 'Tu despacho no es todavía un negocio: es un trabajo con clientes. Todo pasa por ti porque nada está escrito, y eso no se arregla con más herramientas: se arregla con orden.',
  },
  {
    max: 13,
    title: 'Tienes un sistema a medias',
    desc: 'Hay intuición de orden, y en parte lo hay. Pero no sostiene el peso: funciona porque tú empujas, no porque el sistema aguante.',
  },
  {
    max: 19,
    title: 'Ordenado, pero frágil',
    desc: 'Tienes más orden del que la mayoría. El problema es que se rompe justo cuando creces: un caso grande, una persona nueva o una semana de vacaciones.',
  },
  {
    max: 24,
    title: 'Negocio predecible',
    desc: 'Tu negocio funciona sin ti en la operación. Eso es raro. Lo que falta no es orden, es apalancamiento.',
  },
];

export default function TestDespacho() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));

  const total = QUESTIONS.length;
  const done = step >= total;
  const score = answers.reduce((acc, v) => acc + (v ?? 0), 0);
  const progress = Math.min(100, Math.round((step / total) * 100));

  const choose = (value) => {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    setStep(step + 1);
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  const restart = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setStep(0);
  };

  const blockScores = BLOCKS.map((name, bi) => ({
    name,
    total: QUESTIONS.reduce(
      (acc, q, i) => (q.block === bi ? acc + (answers[i] ?? 0) : acc),
      0
    ),
  }));

  const band = BANDS.find((b) => score <= b.max) || BANDS[BANDS.length - 1];
  const weakest = blockScores.reduce((a, b) => (b.total < a.total ? b : a), blockScores[0]);

  const whatsappUrl = () => {
    const lines = [
      'Hola Alejo, he hecho el test "¿Tu despacho funciona sin ti?".',
      '',
      `Resultado: ${score}/24 — ${band.title}`,
      blockScores.map((b) => `${b.name}: ${b.total}/6`).join(' · '),
      '',
      `Mi punto más débil: ${weakest.name}.`,
      '',
      'Quiero saber qué harías en mi caso.',
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/70 p-6 md:p-8">
      {!done ? (
        <>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Pregunta {step + 1} de {total}
            </span>
            <span className="text-xs text-gray-500">{BLOCKS[QUESTIONS[step].block]}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-white mb-7 leading-snug">
            {QUESTIONS[step].q}
          </h3>

          <div className="space-y-3">
            {QUESTIONS[step].options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => choose(i)}
                className="w-full text-left px-5 py-4 rounded-xl border border-white/10 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-slate-900 text-gray-300 hover:text-white transition-all text-sm md:text-base"
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={back}
              disabled={step === 0}
              className={`inline-flex items-center gap-2 text-sm transition-colors ${
                step === 0 ? 'text-gray-700 cursor-default' : 'text-gray-400 hover:text-white'
              }`}
            >
              <ArrowLeft size={16} /> Atrás
            </button>
            <span className="text-xs text-gray-600">3 minutos en total</span>
          </div>
        </>
      ) : (
        <>
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Tu resultado
            </span>
            <div className="flex items-end justify-center gap-2 mt-3">
              <span className="text-6xl font-bold text-white">{score}</span>
              <span className="text-2xl text-gray-500 mb-2">/24</span>
            </div>
            <h3 className="text-2xl font-bold text-cyan-400 mt-2">{band.title}</h3>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed mb-7">{band.desc}</p>

          <div className="space-y-3 mb-8">
            {blockScores.map((b) => (
              <div key={b.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{b.name}</span>
                  <span className="text-gray-500">{b.total}/6</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      b.total <= 2
                        ? 'bg-red-500/70'
                        : b.total <= 4
                        ? 'bg-amber-400/80'
                        : 'bg-cyan-400'
                    }`}
                    style={{ width: `${(b.total / 6) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-slate-900/60 mb-7">
            <p className="text-sm text-gray-300">
              <strong className="text-white">Tu punto más débil:</strong> {weakest.name}. Ahí es
              donde empezaría.
            </p>
          </div>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-4 rounded-full font-bold transition-all"
          >
            <MessageCircle size={20} />
            Enviar mi resultado por WhatsApp
            <ArrowRight size={18} />
          </a>

          <Link
            to="/agenda"
            className="mt-3 w-full inline-flex items-center justify-center gap-3 border border-white/15 hover:border-cyan-500/50 text-white px-6 py-4 rounded-full font-bold transition-all"
          >
            Reservar llamada de 30 min
          </Link>

          <div className="flex items-center justify-between mt-5">
            <button
              onClick={restart}
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <RotateCcw size={14} /> Repetir
            </button>
            <span className="text-xs text-gray-600">Sin registro. Sin compromiso.</span>
          </div>
        </>
      )}
    </div>
  );
}
