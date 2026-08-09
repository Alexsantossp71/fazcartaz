import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PosterCanvas } from './PosterCanvas';
import { createDefaultPosterState, getTemplate, getFormat } from '../data/templates';

describe('PosterCanvas', () => {
  const poster = createDefaultPosterState();
  const template = getTemplate(poster.templateId);

  it('renderiza a prévia do cartaz com role article', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByRole('article', { name: 'Prévia do cartaz' })).toBeInTheDocument();
  });

  it('mostra o nome e as dimensões do formato', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    const format = getFormat(poster.formatId);
    expect(screen.getByText(format.name)).toBeInTheDocument();
    expect(screen.getByText(`${format.width} \u00d7 ${format.height}px`)).toBeInTheDocument();
  });

  it('mostra o badge "Prévia em tempo real"', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText('Prévia em tempo real')).toBeInTheDocument();
  });

  it('aplica a classe CSS correta do layout', () => {
    const { container } = render(<PosterCanvas poster={poster} template={template} />);
    const posterEl = container.querySelector('.poster');
    expect(posterEl).toHaveClass(`poster--${template.layout}`);
  });

  it('renderiza o título do cartaz', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText(poster.title)).toBeInTheDocument();
  });

  it('renderiza o subtítulo do cartaz', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText(poster.subtitle)).toBeInTheDocument();
  });

  it('renderiza o rodapé do cartaz', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText(poster.footer)).toBeInTheDocument();
  });

  it('renderiza o ícone do template quando não há imagem', () => {
    const { container } = render(<PosterCanvas poster={poster} template={template} />);
    const iconEls = container.querySelectorAll('[aria-hidden="true"]');
    const hasIcon = Array.from(iconEls).some(el => el.textContent === template.icon);
    expect(hasIcon).toBe(true);
  });

  it('renderiza o selo/highlight', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText(poster.highlight)).toBeInTheDocument();
  });

  it('atualiza ao trocar o formato para story', () => {
    const storyPoster = { ...poster, formatId: 'story' as const };
    render(<PosterCanvas poster={storyPoster} template={template} />);
    const format = getFormat('story');
    expect(screen.getByText(`${format.width} \u00d7 ${format.height}px`)).toBeInTheDocument();
  });

  it('atualiza ao trocar o formato para a4', () => {
    const a4Poster = { ...poster, formatId: 'a4' as const };
    render(<PosterCanvas poster={a4Poster} template={template} />);
    const format = getFormat('a4');
    expect(screen.getByText(`${format.width} \u00d7 ${format.height}px`)).toBeInTheDocument();
  });

  it('renderiza o preço/chamada do cartaz', () => {
    render(<PosterCanvas poster={poster} template={template} />);
    expect(screen.getByText(poster.price)).toBeInTheDocument();
  });
});
