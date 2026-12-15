import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Headphones, Linkedin, Play } from 'lucide-react';
import Nav from './Nav';
import Footer from './Footer';
import XLogo from './XLogo';
import { getPost } from './blog/posts';
import { PillLink, ArrowLink } from './components/Rv';
import YouTube from './components/YouTube';

const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const VideoPlayer = ({ src, label }) => {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(src, { method: 'HEAD' })
      .then((r) => {
        const type = r.headers.get('content-type') || '';
        if (alive) setOk(r.ok && type.startsWith('video/'));
      })
      .catch(() => {
        if (alive) setOk(false);
      });
    return () => {
      alive = false;
    };
  }, [src]);

  if (!ok) return null;

  return (
    <div className="rv-media-box">
      {label && (
        <p className="k">
          <Play size={13} aria-hidden="true" /> {label}
        </p>
      )}
      <video controls preload="none" playsInline src={src} onError={() => setOk(false)} />
    </div>
  );
};

const Block = ({ block }) => {
  switch (block.t) {
    case 'cta':
      return (
        <div className="rv-post-actions">
          <PillLink to={block.to}>{block.text}</PillLink>
        </div>
      );
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'quote':
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    case 'youtube':
      return (
        <figure className="rv-post-video">
          {block.label && <p className="rv-video-label">{block.label}</p>}
          <YouTube id={block.id} title={block.title || 'Vídeo'} />
        </figure>
      );
    case 'list':
      return block.ordered ? (
        <ol>
          {block.items.map((item, i) => (
            <li key={item}>
              <span className="n">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <span className="dot" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return <p>{block.text}</p>;
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="rv-page">
        <Nav />
        <div className="rv-wrap rv-post-missing">
          <h1>Ese post no existe</h1>
          <ArrowLink to="/blog/">Volver al blog</ArrowLink>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead rv-masthead--compact">
        <div className="rv-wrap rv-masthead-inner">
          <Link to="/blog/" className="rv-back">
            <ArrowLeft size={14} aria-hidden="true" /> Blog
          </Link>

          <h1>{post.title}</h1>

          <div className="rv-masthead-meta">
            <span>{formatDate(post.date)}</span>
            <i />
            <span>{post.minutes} min de lectura</span>
          </div>
        </div>
      </header>

      <main className="rv-post-article">
        <div className="rv-wrap">
          <article className="rv-post-content">
            {post.video && <VideoPlayer src={post.video} label={post.videoLabel} />}

            {post.audio && (
              <div className="rv-media-box">
                <p className="k">
                  <Headphones size={13} aria-hidden="true" /> {post.audioLabel}
                </p>
                <audio controls preload="none" src={post.audio} />
              </div>
            )}

            <div className="rv-prose">
              {post.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            <div className="rv-byline">
              <img src="/alejo-retrato.jpg" alt="Alejandro Moreno Azcárate" />
              <div>
                <p className="name">Alejandro Moreno Azcárate</p>
                <p className="role">Arquitecto de empresas que escalan</p>
                <p className="bio">
                  Veinte años construyendo y dirigiendo negocios. Hoy diseño sistemas que funcionan
                  sin su fundador.
                </p>
                <div className="links">
                  <a
                    href="https://www.linkedin.com/in/alejomoreno/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={13} aria-hidden="true" /> LinkedIn
                  </a>
                  <a
                    href="https://x.com/alejomoreno"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X de Alejandro Moreno"
                    title="X"
                  >
                    <XLogo size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="rv-post-close">
              <p>Si tu negocio se para cuando tú no estás, el problema no es la IA.</p>
              <PillLink to="/frontier-firms/#test">Hacer el test</PillLink>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
