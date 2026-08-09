import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EditorPanel } from './EditorPanel';
import { createDefaultPosterState } from '../data/templates';

describe('EditorPanel', () => {
  const defaultProps = {
    poster: createDefaultPosterState(),
    onChange: vi.fn(),
    onApplyExample: vi.fn(),
    onReset: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza o título "Personalize o cartaz"', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(
      screen.getByRole('heading', { name: 'Personalize o cartaz' })
    ).toBeInTheDocument();
  });

  it('mostra o badge "Passo 2"', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(screen.getByText('Passo 2')).toBeInTheDocument();
  });

  it('renderiza o campo de título com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const titleField = screen.getByLabelText('Título principal');
    expect(titleField).toHaveValue(defaultProps.poster.title);
  });

  it('renderiza o campo de descrição com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const subtitleField = screen.getByLabelText('Descrição');
    expect(subtitleField).toHaveValue(defaultProps.poster.subtitle);
  });

  it('renderiza o campo de rodapé com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const footerField = screen.getByLabelText('Rodapé / contato');
    expect(footerField).toHaveValue(defaultProps.poster.footer);
  });

  it('renderiza o campo de selo/data com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const highlightField = screen.getByLabelText('Selo / data');
    expect(highlightField).toHaveValue(defaultProps.poster.highlight);
  });

  it('renderiza o campo de preço com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const priceField = screen.getByLabelText('Preço / chamada');
    expect(priceField).toHaveValue(defaultProps.poster.price);
  });

  it('renderiza o select de formato com o valor atual', () => {
    render(<EditorPanel {...defaultProps} />);
    const formatSelect = screen.getByLabelText('Formato');
    expect(formatSelect).toHaveValue('square');
  });

  it('renderiza os campos de cor (fundo, destaque, texto)', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(screen.getByLabelText('Fundo')).toHaveValue(defaultProps.poster.backgroundColor);
    expect(screen.getByLabelText('Destaque')).toHaveValue(defaultProps.poster.accentColor);
    expect(screen.getByLabelText('Texto')).toHaveValue(defaultProps.poster.textColor);
  });

  it('chama onChange ao editar o título', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<EditorPanel {...defaultProps} onChange={onChange} />);
    const titleField = screen.getByLabelText('Título principal');
    await user.clear(titleField);
    await user.type(titleField, 'NOVO');
    expect(onChange).toHaveBeenCalled();
    const lastCall = onChange.mock.calls[onChange.mock.calls.length - 1];
    expect(lastCall[0]).toBe('title');
    expect(lastCall[1]).toBe('NOVO');
  });

  it('chama onChange ao alterar o formato', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<EditorPanel {...defaultProps} onChange={onChange} />);
    await user.selectOptions(screen.getByLabelText('Formato'), 'story');
    expect(onChange).toHaveBeenCalledWith('formatId', 'story');
  });

  it('chama onChange ao alterar a cor de fundo via fireEvent', () => {
    const onChange = vi.fn();
    render(<EditorPanel {...defaultProps} onChange={onChange} />);
    const colorInput = screen.getByLabelText('Fundo') as HTMLInputElement;
    fireEvent.change(colorInput, { target: { value: '#ff0000' } });
    expect(onChange).toHaveBeenCalledWith('backgroundColor', '#ff0000');
  });

  it('mostra os textos rápidos (quick examples)', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(screen.getByText('Textos rápidos')).toBeInTheDocument();
  });

  it('chama onApplyExample ao clicar em um texto rápido', async () => {
    const user = userEvent.setup();
    const onApplyExample = vi.fn();
    render(<EditorPanel {...defaultProps} onApplyExample={onApplyExample} />);
    await user.click(screen.getByRole('button', { name: /Promoção relâmpago/ }));
    expect(onApplyExample).toHaveBeenCalledWith('promo-relampago');
  });

  it('chama onReset ao clicar no botão de restaurar', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();
    render(<EditorPanel {...defaultProps} onReset={onReset} />);
    await user.click(screen.getByRole('button', { name: /Restaurar exemplo inicial/ }));
    expect(onReset).toHaveBeenCalled();
  });

  it('renderiza o input de imagem', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(screen.getByLabelText('Imagem opcional')).toBeInTheDocument();
  });

  it('mostra o botão de remover imagem quando há imagem', () => {
    const posterWithImage = { ...defaultProps.poster, imageDataUrl: 'data:image/png;base64,abc' };
    render(<EditorPanel {...defaultProps} poster={posterWithImage} />);
    expect(screen.getByRole('button', { name: /Remover imagem/ })).toBeInTheDocument();
  });

  it('não mostra o botão de remover imagem quando não há imagem', () => {
    render(<EditorPanel {...defaultProps} />);
    expect(screen.queryByRole('button', { name: /Remover imagem/ })).not.toBeInTheDocument();
  });
});
