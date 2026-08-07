import { templates } from '../data/templates';

interface TemplatePickerProps {
  selectedTemplateId: string;
  onSelect: (templateId: string) => void;
}

export function TemplatePicker({ selectedTemplateId, onSelect }: TemplatePickerProps) {
  return (
    <section className="panel" aria-labelledby="templates-title">
      <div className="panel__header">
        <span className="eyebrow">Passo 1</span>
        <h2 id="templates-title">Escolha um modelo</h2>
      </div>

      <div className="template-grid">
        {templates.map((template) => (
          <button
            className={`template-card ${selectedTemplateId === template.id ? 'template-card--active' : ''}`}
            key={template.id}
            type="button"
            onClick={() => onSelect(template.id)}
            title={template.description}
          >
            <span className="template-card__icon" aria-hidden="true">{template.icon}</span>
            <span>
              <strong>{template.name}</strong>
              <small>{template.category}</small>
              <em>{template.description}</em>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
