import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { usePosterState } from './usePosterState';
import { createDefaultPosterState } from '../data/templates';

const STORAGE_KEY = 'fazcartaz.poster.v1';

describe('usePosterState', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('começa com o estado padrão quando não há rascunho salvo', () => {
    const { result } = renderHook(() => usePosterState());
    expect(result.current.poster.templateId).toBe(createDefaultPosterState().templateId);
  });

  it('atualiza um campo do cartaz', () => {
    const { result } = renderHook(() => usePosterState());
    act(() => result.current.updatePoster('title', 'PROMOÇÃO DE NATAL'));
    expect(result.current.poster.title).toBe('PROMOÇÃO DE NATAL');
  });

  it('aplica um template e herda os valores padrão dele', () => {
    const { result } = renderHook(() => usePosterState());
    act(() => result.current.applyTemplate('evento'));
    expect(result.current.poster.templateId).toBe('evento');
    expect(result.current.poster.title).toBe('FESTA DE ANIVERSÁRIO');
    expect(result.current.poster.accentColor).toBe('#f472b6');
  });

  it('aplica um texto rápido (quick example)', () => {
    const { result } = renderHook(() => usePosterState());
    act(() => result.current.applyQuickExample('promo-relampago'));
    expect(result.current.poster.title).toBe('PROMOÇÃO RELÂMPAGO');
    expect(result.current.poster.price).toBe('a partir de R$ 9,99');
  });

  it('restaura o estado padrão com resetPoster', () => {
    const { result } = renderHook(() => usePosterState());
    act(() => {
      result.current.applyTemplate('aviso');
      result.current.updatePoster('title', 'QUALQUER COISA');
    });
    act(() => result.current.resetPoster());
    expect(result.current.poster.templateId).toBe(createDefaultPosterState().templateId);
    expect(result.current.poster.title).toBe(createDefaultPosterState().title);
  });

  it('persiste o rascunho no localStorage', async () => {
    const { result } = renderHook(() => usePosterState());
    act(() => result.current.updatePoster('title', 'RASCUNHO SALVO'));
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
      expect(saved.title).toBe('RASCUNHO SALVO');
    });
  });

  it('recupera o rascunho salvo ao iniciar', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...createDefaultPosterState(), title: 'DO ARQUIVO' }),
    );
    const { result } = renderHook(() => usePosterState());
    expect(result.current.poster.title).toBe('DO ARQUIVO');
  });

  it('ignora dados corrompidos no localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{{{ json inválido');
    const { result } = renderHook(() => usePosterState());
    expect(result.current.poster.title).toBe(createDefaultPosterState().title);
  });
});
