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
    tone: 'green',
    title: 'Lista para escalar',
    desc: 'Tu empresa ya tiene estructura: puede crecer sin que todo pase por ti. Lo que falta no es orden, es aprovecharlo.',
    cta: 'Si quieres el siguiente salto, para que la IA ejecute partes clave de la operación y escalar sin contratar más gente, agenda una charla de 30 minutos y revisamos si aplicas a uno de los dos Diagnósticos gratuitos que quedan.',
  },
  {
    max: 15,
    level: 'Nivel amarillo',
    tone: 'amber',
    title: 'Crece a tu costa',
    desc: 'Puede crecer, pero cada cliente nuevo te cuesta más horas de las que tienes. Estás gastando entre 10 y 15 horas a la semana en decisiones repetitivas y propuestas artesanales.',
    cta: 'Estás en el punto exacto para instalar arquitectura operativa antes de quemarte. Aplicas a uno de los dos Diagnósticos gratuitos que quedan (US$750). Reserva tu llamada de encaje de 30 minutos.',
  },
  {
    max: 24,
    level: 'Nivel rojo',
    tone: 'red',
    title: 'El techo está en la operación',
    desc: 'Todo pasa por ti porque nada está escrito. Meter más clientes o más herramientas ahora mismo solo multiplicaría el caos. No es falta de ambición: es falta de estructura.',
    cta: 'Necesitas ordenar la casa con urgencia. Tienes prioridad para aplicar a uno de los dos Diagnósticos gratuitos que quedan (US$750). Reserva tu llamada de 30 minutos antes de que se llenen los 2 cupos.',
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
      'Hola Alejo, he hecho el test "¿Puede tu empresa crecer sin romperse?".',
      '',
      `Resultado: ${score}/${max} — ${band.title}`,
      blockScores.map((b) => `${b.name}: ${b.total}/6`).join(' · '),
      '',
      `Donde más duele: ${focusLabel}.`,
      '',
      'Quiero aplicar a uno de los Diagnósticos gratuitos.',
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="rv-test">
      {!done ? (
        <>
          <div className="rv-test-top">
            <span className="step">
              Afirmación {step + 1} de {total}
            </span>
            <span className="block">{BLOCKS[QUESTIONS[step].block]}</span>
          </div>
          <div className="rv-test-bar" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>

          <h3 className="rv-test-q">{QUESTIONS[step].q}</h3>

          <div className="rv-test-options">
            {SCALE.map((opt, i) => (
              <button key={opt.value} className="rv-test-opt" onClick={() => choose(opt.value)}>
                <span className="idx" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="lab">{opt.label}</span>
                  <span className="hint">{opt.hint}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="rv-test-nav">
            <button className="rv-test-back" onClick={back} disabled={step === 0}>
              <ArrowLeft size={15} /> Atrás
            </button>
            <span>2 minutos en total</span>
          </div>
        </>
      ) : (
        <>
          <div className="rv-test-result">
            <span className="k">Tu resultado</span>
            <div className="rv-test-score">
              <span className={`big tone-${band.tone}`}>{score}</span>
              <span className="of">/{max}</span>
            </div>
            <div className={`rv-test-level tone-${band.tone}`}>{band.level}</div>
            <h3 className="rv-test-band-title">{band.title}</h3>
          </div>

          <p className="rv-test-desc">{band.desc}</p>

          <div className="rv-test-blocks">
            {blockScores.map((b) => {
              const tone = b.total >= 5 ? 'red' : b.total >= 3 ? 'amber' : 'green';
              return (
                <div key={b.name} className="rv-test-blk">
                  <div className="row">
                    <span>{b.name}</span>
                    <span>{b.total}/6</span>
                  </div>
                  <div className="bar">
                    <span
                      className={`bar-${tone}`}
                      style={{ width: `${(b.total / 6) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rv-test-note">
            {maxBlock === 0 ? (
              <>
                <strong>No hay un área crítica.</strong> Ese no es tu problema.
              </>
            ) : (
              <>
                <strong>Donde más duele:</strong> {focusLabel}. Ahí empezaría.
              </>
            )}
          </div>

          <div className="rv-test-cta">{band.cta}</div>

          <div className="rv-test-actions">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-test-main"
            >
              <MessageCircle size={19} />
              Enviar mi resultado por WhatsApp
              <ArrowRight size={17} />
            </a>

            <Link to="/agenda/" className="rv-test-second">
              Reservar llamada de 30 min
            </Link>
          </div>

          <div className="rv-test-foot">
            <button className="rv-test-restart" onClick={restart}>
              <RotateCcw size={14} /> Repetir
            </button>
            <span>Sin registro. Sin compromiso.</span>
          </div>
        </>
      )}
    </div>
  );
}
