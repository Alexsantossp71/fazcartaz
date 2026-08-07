import type { PosterState } from '../types/poster';
import { describe, it, expect } from 'vitest';
import {
  formats,
  templates,
  quickExamples,
  getTemplate,
  getQuickExample,
  getFormat,
  createDefaultPosterState,
} from './templates';

describe('dados de templates', () => {
  it('expõe os 9 modelos iniciais', () => {
    expect(templates).toHaveLength(9);
  });

  it('cada template tem configurações de cores válidas', () => {
    for (const template of templates) {
      expect(template.id).toBeTruthy();
      expect(template.defaults.title).toBeTruthy();
      expect(template.defaults.backgroundColor).toMatch(/^#([0-9a-f]{6})$/i);
      expect(template.defaults.accentColor).toMatch(/^#([0-9a-f]{6})$/i);
      expect(template.defaults.textColor).toMatch(/^#([0-9a-f]{6})$/i);
    }
  });

  it('cada template tem um layout conhecido', () => {
    const layouts = ['promo', 'event', 'notice', 'social'];
    for (const template of templates) {
      expect(layouts).toContain(template.layout);
    }
  });

  it('não há templates com o mesmo id', () => {
    const ids = templates.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('formatos de exportação', () => {
  it('oferece quadrado, story e A4', () => {
    expect(formats.map((f) => f.id)).toEqual(['square', 'story', 'a4']);
  });

  it('as dimensões dos formatos são consistentes', () => {
    expect(formats.find((f) => f.id === 'square')?.width).toBe(1080);
    expect(formats.find((f) => f.id === 'square')?.height).toBe(1080);
    expect(formats.find((f) => f.id === 'story')?.height).toBe(1920);
    expect(formats.find((f) => f.id === 'a4')?.width).toBe(794);
  });
});

describe('getTemplate / getQuickExample / getFormat', () => {
  it('retorna o template pelo id', () => {
    expect(getTemplate('mercado').name).toBe('Promoção de Mercado');
  });

  it('cai no primeiro template quando o id não existe', () => {
    expect(getTemplate('nao-existe').id).toBe(templates[0].id);
  });

  it('retorna o exemplo rápido pelo id', () => {
    expect(getQuickExample('promo-relampago').name).toBe('Promoção relâmpago');
  });

  it('cai no primeiro exemplo rápido quando o id não existe', () => {
    expect(getQuickExample('nao-existe').id).toBe(quickExamples[0].id);
  });

  it('retorna o formato pelo id', () => {
    expect(getFormat('story').name).toBe('Story / Status');
  });

  it('cai no formato quadrado quando o id não existe', () => {
    expect(getFormat('nao-existe' as PosterState['formatId']).id).toBe('square');
  });
});

describe('createDefaultPosterState', () => {
  it('cria um estado válido com o primeiro template e formato quadrado', () => {
    const state = createDefaultPosterState();
    expect(state.templateId).toBe(templates[0].id);
    expect(state.formatId).toBe('square');
    expect(state.title).toBe(templates[0].defaults.title);
  });

  it('todos os campos de texto existem e são strings', () => {
    const state = createDefaultPosterState();
    for (const key of ['title', 'subtitle', 'highlight', 'price', 'footer'] as const) {
      expect(typeof state[key]).toBe('string');
      expect(state[key].length).toBeGreaterThan(0);
    }
  });
});
