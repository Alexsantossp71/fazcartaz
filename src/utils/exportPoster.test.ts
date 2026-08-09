import { describe, it, expect } from 'vitest';

describe('funções utilitárias de exportação', () => {
  it('o módulo exportPoster.ts pode ser importado sem erros', async () => {
    const mod = await import('../utils/exportPoster');
    expect(mod).toBeDefined();
    expect(typeof mod.exportPosterAsPng).toBe('function');
  });

  it('exportPosterAsPng recebe 3 argumentos', async () => {
    const mod = await import('../utils/exportPoster');
    expect(mod.exportPosterAsPng.length).toBe(3);
  });
});

describe('validação de dados do cartaz para exportação', () => {
  it('template contém dados necessários para renderização', async () => {
    const { templates } = await import('../data/templates');
    for (const template of templates) {
      expect(template.defaults.title).toBeTruthy();
      expect(template.defaults.backgroundColor).toMatch(/^#[0-9a-f]{6}$/i);
      expect(template.defaults.accentColor).toMatch(/^#[0-9a-f]{6}$/i);
      expect(template.defaults.textColor).toMatch(/^#[0-9a-f]{6}$/i);
      expect(['promo', 'event', 'notice', 'social']).toContain(template.layout);
    }
  });

  it('formatos possuem dimensões válidas para canvas', async () => {
    const { formats } = await import('../data/templates');
    for (const format of formats) {
      expect(format.width).toBeGreaterThan(0);
      expect(format.height).toBeGreaterThan(0);
      expect(Number.isInteger(format.width)).toBe(true);
      expect(Number.isInteger(format.height)).toBe(true);
    }
  });

  it('estado padrão do cartaz é válido para exportação', async () => {
    const { createDefaultPosterState } = await import('../data/templates');
    const state = createDefaultPosterState();
    expect(state.title).toBeTruthy();
    expect(state.backgroundColor).toMatch(/^#[0-9a-f]{6}$/i);
    expect(state.accentColor).toMatch(/^#[0-9a-f]{6}$/i);
    expect(state.textColor).toMatch(/^#[0-9a-f]{6}$/i);
  });
});
