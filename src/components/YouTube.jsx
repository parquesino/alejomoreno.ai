import React, { useState } from 'react';
import { Play } from 'lucide-react';

// Vídeo de YouTube como fachada: la página solo carga la miniatura y, al
// pulsar, se sustituye por el reproductor sin cookies de seguimiento.
export default function YouTube({ id, title, className = '' }) {
  const [play, setPlay] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);

  return (
    <div className={`rv-video${className ? ` ${className}` : ''}`}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Reproducir: ${title}`}>
          <img
            src={thumb}
            alt={title}
            loading="lazy"
            onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
          />
          <span className="rv-video-shade" />
          <span className="rv-video-play">
            <Play size={28} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
