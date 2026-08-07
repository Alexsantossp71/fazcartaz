import { useEffect, useMemo, useState } from 'react';
import { createDefaultPosterState, getQuickExample, getTemplate } from '../data/templates';
import type { PosterState } from '../types/poster';

const STORAGE_KEY = 'fazcartaz.poster.v1';

export function usePosterState() {
  const [poster, setPoster] = useState<PosterState>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return createDefaultPosterState();
      return { ...createDefaultPosterState(), ...JSON.parse(stored) } as PosterState;
    } catch {
      return createDefaultPosterState();
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(poster));
  }, [poster]);

  const selectedTemplate = useMemo(() => getTemplate(poster.templateId), [poster.templateId]);

  const updatePoster = <K extends keyof PosterState>(key: K, value: PosterState[K]) => {
    setPoster((current) => ({ ...current, [key]: value }));
  };

  const applyTemplate = (templateId: string) => {
    const template = getTemplate(templateId);
    setPoster((current) => ({
      ...current,
      templateId: template.id,
      ...template.defaults,
      imageDataUrl: current.imageDataUrl,
    }));
  };

  const applyQuickExample = (exampleId: string) => {
    const example = getQuickExample(exampleId);
    setPoster((current) => ({
      ...current,
      ...example.values,
    }));
  };

  const resetPoster = () => {
    setPoster(createDefaultPosterState());
  };

  return {
    poster,
    selectedTemplate,
    setPoster,
    updatePoster,
    applyTemplate,
    applyQuickExample,
    resetPoster,
  };
}
