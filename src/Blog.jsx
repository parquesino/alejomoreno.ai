import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Nav from './Nav';
import Footer from './Footer';
import { posts } from './blog/posts';

const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export default function Blog() {
  return (
    <div className="rv-page">
      <Nav />

      <header className="rv-masthead rv-masthead--compact">
        <div className="rv-wrap rv-masthead-inner">
          <p className="rv-masthead-kicker">Blog</p>
          <h1>
            Ideas sobre empresas
            <em>que escalan de verdad.</em>
          </h1>
          <p className="rv-masthead-lead">
            Lo que aprendo construyendo sistemas: SEO, IA, estructura y las decisiones que hacen que
            una empresa crezca sin romperse.
          </p>
        </div>
      </header>

      <main className="rv-section">
        <div className="rv-wrap">
          <div className="rv-blog-list">
            {[...posts]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((post) => (
                <Link key={post.slug} to={`/blog/${post.slug}/`} className="rv-post-row">
                  <div className="rv-post-meta">
                    <span>{formatDate(post.date)}</span>
                    <span>{post.minutes} min de lectura</span>
                  </div>

                  <div>
                    <h2>{post.title}</h2>
                    <p className="excerpt">{post.excerpt}</p>
                    <span className="more">
                      Leer el post <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
