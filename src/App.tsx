import { useState } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { PosterCanvas } from './components/PosterCanvas';
import { TemplatePicker } from './components/TemplatePicker';
import { getFormat } from './data/templates';
import { usePosterState } from './hooks/usePosterState';
import { exportPosterAsPng } from './utils/exportPoster';

function App() {
  const { poster, selectedTemplate, updatePoster, applyTemplate, applyQuickExample, resetPoster } = usePosterState();
  const [isExporting, setIsExporting] = useState(false);
  const format = getFormat(poster.formatId);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportPosterAsPng(poster, selectedTemplate, format);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main>
      <header className="hero">
        <div className="hero__content">
          <span className="hero__badge">MVP funcional</span>
          <h1>FazCartaz</h1>
          <p>
            Crie cartazes simples para promoções, eventos, avisos e redes sociais. Escolha um modelo,
            edite os textos, ajuste as cores e baixe em PNG.
          </p>
          <div className="hero__actions">
            <a className="button button--ghost" href="#editor">Começar agora</a>
            <button className="button button--primary" type="button" onClick={handleExport} disabled={isExporting}>
              {isExporting ? 'Gerando PNG...' : 'Baixar cartaz PNG'}
            </button>
          </div>
        </div>
      </header>

      <section className="workspace" id="editor">
        <div className="workspace__controls">
          <TemplatePicker selectedTemplateId={poster.templateId} onSelect={applyTemplate} />
          <EditorPanel
            poster={poster}
            onChange={updatePoster}
            onApplyExample={applyQuickExample}
            onReset={resetPoster}
          />
        </div>

        <aside className="workspace__preview">
          <PosterCanvas poster={poster} template={selectedTemplate} />
          <div className="export-card">
            <div>
              <span className="eyebrow">Passo 3</span>
              <h2>Exportar</h2>
              <p>O arquivo será salvo em PNG no tamanho {format.width} × {format.height}px.</p>
            </div>
            <button className="button button--primary button--full" type="button" onClick={handleExport} disabled={isExporting}>
              {isExporting ? 'Preparando download...' : 'Baixar PNG'}
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;
