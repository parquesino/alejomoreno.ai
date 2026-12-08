import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, RotateCcw, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '34655328878';

const BLOCKS = [
  'Dependencia del socio',
  'Cómo entra el dinero',
  'Cómo se ejecuta el trabajo',
  'Uso real de la IA',
];

// 0 = casi nunca · 1 = a veces · 2 = casi siempre
// Más puntos = más dependencia del dueño.
const SCALE = [
  { value: 0, label: 'Casi nunca', hint: 'Esto ya corre solo sin mí' },
  { value: 1, label: 'A veces', hint: 'Depende de la semana' },
  { value: 2, label: 'Casi siempre', hint: 'Es mi día a día' },
];

const QUESTIONS = [
  {
    block: 0,
    q: 'Cuando entra un cliente nuevo o un servicio complejo, ¿tienes que intervenir tú para definir cómo se va a abordar?',
  },
  {
    block: 0,
    q: 'Si te vas 15 días sin abrir el correo ni WhatsApp, ¿se frenan las aprobaciones, las propuestas o las entregas importantes?',
  },
  {
    block: 0,
    q: '¿Tu equipo te interrumpe varias veces al día para preguntarte "cómo hacemos esto" o "qué le respondo a este cliente"?',
  },
  {
    block: 1,
    q: '¿Hacer una propuesta o cotización te toma horas porque cada vez empiezas casi desde cero, buscando documentos viejos en tu computador?',
  },
  {
    block: 1,
    q: '¿Se te han enfriado o perdido clientes potenciales porque te demoraste en responder o se te olvidó el seguimiento?',
  },
  {
    block: 1,
    q: '¿Tus ingresos del mes dependen más de tu esfuerzo personal que de un sistema de captación y cierre que funcione solo?',
  },
  {
    block: 2,
    q: '¿Sientes que cada proyecto se resuelve de forma artesanal, según el criterio y la memoria de quien lo atiende?',
  },
  {
    block: 2,
    q: '¿Tienes que revisar casi todo antes de que salga al cliente porque, si no lo miras tú, no sale con tu estándar?',
  },
  {
    block: 2,
    q: 'Cuando alguien del equipo falta o se va, ¿se pierde conocimiento crítico porque estaba en su cabeza y no en un sistema?',
  },
  {
    block: 3,
    q: '¿Usan ChatGPT o herramientas de IA solo para tareas sueltas (redactar correos, resumir textos), pero el flujo de trabajo sigue siendo 100 % manual?',
  },
  {
    block: 3,
    q: '¿Han comprado herramientas o probado automatizaciones que terminaron abandonadas porque nadie las integró a la operación real?',
  },
  {
    block: 3,
    q: '¿Sientes que trabajas más horas que hace dos años, pero tu margen o tu tiempo libre no han crecido al mismo ritmo?',
  },
];

const BANDS = [
  {
    max: 7,
    level: 'Nivel verde',
    title: 'Operación estructurada',
    desc: 'Tienes una base sólida. Tu negocio ya tiene reglas claras y no depende de tu presencia constante para respirar.',
    cta: 'Si quieres el siguiente salto, para que la IA ejecute partes clave de la operación y escalar sin contratar más gente, agenda una charla de 30 minutos y revisamos si aplicas a uno de los 5 Diagnósticos gratuitos.',
    text: 'text-emerald-400',
    bar: 'bg-emerald-400',
    chip: 'bg-emerald-500/10 border-emerald-500/30',
  },
  {
    max: 15,
    level: 'Nivel amarillo',
    title: 'Autoempleo sofisticado',
    desc: 'Facturas y tienes clientes, pero tú sigues siendo el pegamento que mantiene todo unido. Estás perdiendo entre 10 y 15 horas a la semana en decisiones repetitivas y propuestas artesanales.',
    cta: 'Estás en el punto exacto para instalar arquitectura operativa antes de quemarte. Aplicas a uno de los 5 Diagnósticos gratuitos (750 €). Reserva tu llamada de encaje de 30 minutos.',
    text: 'text-amber-400',
    bar: 'bg-amber-400',
    chip: 'bg-amber-500/10 border-amber-500/30',
  },
  {
    max: 24,
    level: 'Nivel rojo',
    title: 'Alerta de cuello de botella',
    desc: 'Hoy no tienes un despacho escalable: tienes una cárcel de alta exigencia donde todo pasa por tu cabeza, tu memoria y tu horario. Meter más clientes o más herramientas de IA ahora mismo solo va a multiplicar el caos.',
    cta: 'Necesitas ordenar la casa con urgencia. Tienes prioridad para aplicar a uno de los 5 Diagnósticos gratuitos (750 €). Reserva tu llamada de 30 minutos antes de que se llenen los 5 cupos.',
    text: 'text-rose-400',
    bar: 'bg-rose-500',
    chip: 'bg-rose-500/10 border-rose-500/30',
  },
];

export default function TestDespacho() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));

  const total = QUESTIONS.length;
  const done = step >= total;
  const score = answers.reduce((acc, v) => acc + (v ?? 0), 0);
  const max = total * 2;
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
  const maxBlock = Math.max(...blockScores.map((b) => b.total));
  const worstBlocks = blockScores.filter((b) => b.total === maxBlock);
  const focusLabel =
    maxBlock === 0
      ? 'ninguna: no hay un área crítica'
      : worstBlocks.length === 1
        ? worstBlocks[0].name
        : `varias áreas a la vez (${worstBlocks.map((b) => b.name).join(', ')})`;

  const whatsappUrl = () => {
    const lines = [
      'Hola Alejo, he hecho el test "¿Eres dueño de un despacho o empleado de tu propia cabeza?".',
      '',
      `Resultado: ${score}/${max} — ${band.title}`,
      blockScores.map((b) => `${b.name}: ${b.total}/6`).join(' · '),
      '',
      `Donde más duele: ${focus.name}.`,
      '',
      'Quiero aplicar a uno de los Diagnósticos gratuitos.',
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/70 p-6 md:p-8">
      {!done ? (
        <>
          <div className="flex items-center justify-between mb-2 gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Afirmación {step + 1} de {total}
            </span>
            <span className="text-xs text-gray-500 text-right">{BLOCKS[QUESTIONS[step].block]}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h3 className="text-lg md:text-xl font-bold text-white mb-7 leading-snug">
            {QUESTIONS[step].q}
          </h3>

          <div className="space-y-3">
            {SCALE.map((opt) => (
              <button
                key={opt.value}
                onClick={() => choose(opt.value)}
                className="w-full text-left px-5 py-4 rounded-xl border border-white/10 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-slate-900 transition-all group"
              >
                <span className="block text-white font-semibold text-sm md:text-base">
                  {opt.label}
                </span>
                <span className="block text-xs text-gray-500 group-hover:text-gray-400 mt-0.5">
                  {opt.hint}
                </span>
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
            <span className="text-xs text-gray-600">2 minutos en total</span>
          </div>
        </>
      ) : (
        <>
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Tu resultado
            </span>
            <div className="flex items-end justify-center gap-2 mt-3">
              <span className={`text-6xl font-bold ${band.text}`}>{score}</span>
              <span className="text-2xl text-gray-500 mb-2">/{max}</span>
            </div>
            <div
              className={`inline-block mt-3 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest ${band.chip} ${band.text}`}
            >
              {band.level}
            </div>
            <h3 className="text-2xl font-bold text-white mt-3">{band.title}</h3>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed mb-6">{band.desc}</p>

          <div className="space-y-3 mb-6">
            {blockScores.map((b) => (
              <div key={b.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{b.name}</span>
                  <span className="text-gray-500">{b.total}/6</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      b.total >= 5 ? 'bg-rose-500' : b.total >= 3 ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${(b.total / 6) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-slate-900/60 mb-6">
            <p className="text-sm text-gray-300">
              {maxBlock === 0 ? (
                <>
                  <strong className="text-white">No hay un área crítica.</strong> Ese no es tu
                  problema.
                </>
              ) : (
                <>
                  <strong className="text-white">Donde más duele:</strong> {focusLabel}. Ahí
                  empezaría.
                </>
              )}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 mb-6">
            <p className="text-sm text-gray-300 leading-relaxed">{band.cta}</p>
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
