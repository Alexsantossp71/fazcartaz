import type { CSSProperties } from 'react';
import { getFormat } from '../data/templates';
import type { PosterState, PosterTemplate } from '../types/poster';

interface PosterCanvasProps {
  poster: PosterState;
  template: PosterTemplate;
}

export function PosterCanvas({ poster, template }: PosterCanvasProps) {
  const format = getFormat(poster.formatId);
  const style = {
    '--poster-bg': poster.backgroundColor,
    '--poster-accent': poster.accentColor,
    '--poster-text': poster.textColor,
    aspectRatio: `${format.width} / ${format.height}`,
  } as CSSProperties;

  return (
    <div className="preview-shell">
      <div className="preview-toolbar">
        <div>
          <span className="eyebrow">Prévia em tempo real</span>
          <strong>{format.name}</strong>
        </div>
        <span>{format.width} × {format.height}px</span>
      </div>

      <article className={`poster poster--${template.layout}`} style={style} aria-label="Prévia do cartaz">
        <div className="poster__orb poster__orb--one" />
        <div className="poster__orb poster__orb--two" />

        {template.layout === 'promo' && <PromoPoster poster={poster} template={template} />}
        {template.layout === 'event' && <EventPoster poster={poster} template={template} />}
        {template.layout === 'notice' && <NoticePoster poster={poster} template={template} />}
        {template.layout === 'social' && <SocialPoster poster={poster} template={template} />}
      </article>
    </div>
  );
}

function ImageBlock({ poster, template, className }: PosterCanvasProps & { className: string }) {
  return (
    <div className={className}>
      {poster.imageDataUrl ? (
        <img src={poster.imageDataUrl} alt="Imagem enviada para o cartaz" />
      ) : (
        <span aria-hidden="true">{template.icon}</span>
      )}
    </div>
  );
}

function PromoPoster({ poster, template }: PosterCanvasProps) {
  return (
    <>
      <span className="poster__pill">{poster.highlight}</span>
      <h1>{poster.title}</h1>
      <div className="poster-promo__middle">
        <ImageBlock poster={poster} template={template} className="poster__image poster__image--circle" />
        <div className="poster__price-card">
          <small>A partir de</small>
          <strong>{poster.price}</strong>
        </div>
      </div>
      <p className="poster__subtitle">{poster.subtitle}</p>
      <p className="poster__footer">{poster.footer}</p>
    </>
  );
}

function EventPoster({ poster, template }: PosterCanvasProps) {
  return (
    <>
      <ImageBlock poster={poster} template={template} className="poster__image poster__image--wide" />
      <span className="poster__pill">{poster.highlight}</span>
      <h1>{poster.title}</h1>
      <p className="poster__subtitle">{poster.subtitle}</p>
      <strong className="poster__callout">{poster.price}</strong>
      <p className="poster__footer">{poster.footer}</p>
    </>
  );
}

function NoticePoster({ poster, template }: PosterCanvasProps) {
  return (
    <>
      <div className="poster-notice__bar">
        <span>{poster.highlight}</span>
        <ImageBlock poster={poster} template={template} className="poster__image poster__image--mini" />
      </div>
      <h1>{poster.title}</h1>
      <div className="poster-notice__box">
        <p className="poster__subtitle">{poster.subtitle}</p>
      </div>
      <strong className="poster__callout">{poster.price}</strong>
      <p className="poster__footer">{poster.footer}</p>
    </>
  );
}

function SocialPoster({ poster, template }: PosterCanvasProps) {
  return (
    <>
      <span className="poster__pill poster__pill--light">{poster.highlight}</span>
      <ImageBlock poster={poster} template={template} className="poster__image poster__image--wide" />
      <h1>{poster.title}</h1>
      <p className="poster__subtitle">{poster.subtitle}</p>
      <strong className="poster__callout">{poster.price}</strong>
      <p className="poster__footer">{poster.footer}</p>
    </>
  );
}
