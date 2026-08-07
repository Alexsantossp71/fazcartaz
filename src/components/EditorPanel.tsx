import type { ChangeEvent } from 'react';
import { formats, quickExamples } from '../data/templates';
import type { PosterState } from '../types/poster';

interface EditorPanelProps {
  poster: PosterState;
  onChange: <K extends keyof PosterState>(key: K, value: PosterState[K]) => void;
  onApplyExample: (exampleId: string) => void;
  onReset: () => void;
}

export function EditorPanel({ poster, onChange, onApplyExample, onReset }: EditorPanelProps) {
  const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange('imageDataUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="panel" aria-labelledby="editor-title">
      <div className="panel__header">
        <span className="eyebrow">Passo 2</span>
        <h2 id="editor-title">Personalize o cartaz</h2>
      </div>

      <div className="quick-examples" aria-label="Textos prontos">
        <div className="quick-examples__header">
          <strong>Textos rápidos</strong>
          <small>Clique para preencher título, chamada e rodapé.</small>
        </div>
        <div className="quick-examples__grid">
          {quickExamples.map((example) => (
            <button key={example.id} type="button" onClick={() => onApplyExample(example.id)}>
              <strong>{example.name}</strong>
              <small>{example.description}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="format">Formato</label>
        <select
          id="format"
          value={poster.formatId}
          onChange={(event) => onChange('formatId', event.target.value as PosterState['formatId'])}
        >
          {formats.map((format) => (
            <option key={format.id} value={format.id}>{format.name} — {format.description}</option>
          ))}
        </select>
      </div>

      <div className="field-grid field-grid--two">
        <div className="field-group">
          <label htmlFor="highlight">Selo / data</label>
          <input
            id="highlight"
            value={poster.highlight}
            onChange={(event) => onChange('highlight', event.target.value)}
            placeholder="Ex.: Só hoje"
          />
        </div>
        <div className="field-group">
          <label htmlFor="price">Preço / chamada</label>
          <input
            id="price"
            value={poster.price}
            onChange={(event) => onChange('price', event.target.value)}
            placeholder="Ex.: R$ 9,99"
          />
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="title">Título principal</label>
        <textarea
          id="title"
          rows={2}
          value={poster.title}
          onChange={(event) => onChange('title', event.target.value)}
          placeholder="Digite o título do cartaz"
        />
      </div>

      <div className="field-group">
        <label htmlFor="subtitle">Descrição</label>
        <textarea
          id="subtitle"
          rows={3}
          value={poster.subtitle}
          onChange={(event) => onChange('subtitle', event.target.value)}
          placeholder="Texto complementar"
        />
      </div>

      <div className="field-group">
        <label htmlFor="footer">Rodapé / contato</label>
        <input
          id="footer"
          value={poster.footer}
          onChange={(event) => onChange('footer', event.target.value)}
          placeholder="WhatsApp, endereço, arroba ou site"
        />
      </div>

      <div className="field-grid field-grid--three">
        <div className="field-group">
          <label htmlFor="backgroundColor">Fundo</label>
          <input
            id="backgroundColor"
            type="color"
            value={poster.backgroundColor}
            onChange={(event) => onChange('backgroundColor', event.target.value)}
          />
        </div>
        <div className="field-group">
          <label htmlFor="accentColor">Destaque</label>
          <input
            id="accentColor"
            type="color"
            value={poster.accentColor}
            onChange={(event) => onChange('accentColor', event.target.value)}
          />
        </div>
        <div className="field-group">
          <label htmlFor="textColor">Texto</label>
          <input
            id="textColor"
            type="color"
            value={poster.textColor}
            onChange={(event) => onChange('textColor', event.target.value)}
          />
        </div>
      </div>

      <div className="upload-box">
        <div>
          <label htmlFor="image">Imagem opcional</label>
          <p>Use foto do produto, evento ou uma imagem de apoio.</p>
        </div>
        <input id="image" type="file" accept="image/*" onChange={handleImage} />
        {poster.imageDataUrl && (
          <button className="button button--ghost" type="button" onClick={() => onChange('imageDataUrl', undefined)}>
            Remover imagem
          </button>
        )}
      </div>

      <button className="button button--secondary" type="button" onClick={onReset}>
        Restaurar exemplo inicial
      </button>
    </section>
  );
}
