import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Headphones } from 'lucide-react';
import Nav from './Nav';
import { getPost } from './blog/posts';

const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const Block = ({ block }) => {
  switch (block.t) {
    case 'h2':
      return (
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4 leading-snug font-serif">
          {block.text}
        </h2>
      );
    case 'quote':
      return (
        <blockquote className="my-10 border-l-2 border-cyan-500 pl-6">
          <p className="text-xl md:text-2xl text-white font-serif leading-snug">{block.text}</p>
        </blockquote>
      );
    case 'list':
      return block.ordered ? (
        <ol className="my-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-4 text-gray-300 font-serif leading-relaxed">
              <span className="text-cyan-400 font-bold shrink-0">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="my-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-4 text-gray-300 font-serif leading-relaxed">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="my-5 text-lg text-gray-300 leading-relaxed font-serif">{block.text}</p>;
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
        <Nav />
        <div className="container mx-auto px-6 max-w-3xl pt-40 pb-24 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Ese post no existe</h1>
          <Link to="/blog" className="text-cyan-400 hover:text-cyan-300">
            Volver al blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <article className="pt-32 md:pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-400 transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Blog
          </Link>

          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5 leading-[1.1]">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-8">
            <span>{formatDate(post.date)}</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span>{post.minutes} min de lectura</span>
          </div>

          {post.audio && (
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 mb-10">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                <Headphones size={14} /> {post.audioLabel}
              </p>
              <audio controls preload="none" src={post.audio} className="w-full" />
            </div>
          )}

          <div className="max-w-2xl">
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/10 text-center">
            <p className="text-gray-400 mb-5">
              Si tu negocio se para cuando tú no estás, el problema no es la IA.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold transition-all"
            >
              Hacer el test <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </article>

      <footer className="border-t border-white/5 py-10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 ALEJO MORENO.ai · Negocios Predecibles</p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-cyan-400">Inicio</Link>
            <Link to="/blog" className="hover:text-cyan-400">Blog</Link>
            <a href="mailto:alejo@alejomoreno.ai" className="hover:text-cyan-400">
              alejo@alejomoreno.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
