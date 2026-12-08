import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Nav from './Nav';
import { posts } from './blog/posts';

const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export default function Blog() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Nav />

      <header className="relative pt-36 pb-12 md:pt-44 md:pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-6 max-w-4xl relative">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-cyan-400">Blog</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mt-6 mb-5 leading-[1.05]">
            Ideas sobre negocios
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600">
              que funcionan sin ti.
            </span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            Lo que aprendo construyendo sistemas: SEO, IA, orden y las decisiones que hacen que un
            negocio deje de depender de su fundador.
          </p>
        </div>
      </header>

      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-white/10 bg-slate-900/40 p-7 md:p-8 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span>{formatDate(post.date)}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-700" />
                  <span>{post.minutes} min de lectura</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-snug group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-400 leading-relaxed mb-5">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">
                  Leer el post <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 ALEJO MORENO.ai · Negocios Predecibles</p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-cyan-400">Inicio</Link>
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
