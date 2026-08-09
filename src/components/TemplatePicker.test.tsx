import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TemplatePicker } from './TemplatePicker';

describe('TemplatePicker', () => {
  const defaultProps = {
    selectedTemplateId: 'mercado',
    onSelect: vi.fn(),
  };

  it('renderiza o título da seção "Escolha um modelo"', () => {
    render(<TemplatePicker {...defaultProps} />);
    expect(
      screen.getByRole('heading', { name: 'Escolha um modelo' })
    ).toBeInTheDocument();
  });

  it('renderiza o badge "Passo 1"', () => {
    render(<TemplatePicker {...defaultProps} />);
    expect(screen.getByText('Passo 1')).toBeInTheDocument();
  });

  it('lista todos os 9 modelos como botões', () => {
    render(<TemplatePicker {...defaultProps} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(9);
  });

  it('mostra o nome de cada modelo', () => {
    render(<TemplatePicker {...defaultProps} />);
    expect(screen.getByText('Promoção de Mercado')).toBeInTheDocument();
    expect(screen.getByText('Card para Rede Social')).toBeInTheDocument();
    expect(screen.getByText('Festa Junina')).toBeInTheDocument();
    expect(screen.getByText('Aviso / Comunicado')).toBeInTheDocument();
  });

  it('mostra categorias nos modelos', () => {
    render(<TemplatePicker {...defaultProps} />);
    const comercioItems = screen.getAllByText('Comércio');
    expect(comercioItems.length).toBeGreaterThanOrEqual(2);
    const comunidadeItems = screen.getAllByText('Comunidade');
    expect(comunidadeItems.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Redes sociais')).toBeInTheDocument();
  });

  it('marca o modelo selecionado como ativo', () => {
    const { container } = render(<TemplatePicker {...defaultProps} />);
    const activeCard = container.querySelector('.template-card--active');
    expect(activeCard).toBeInTheDocument();
    expect(activeCard).toHaveTextContent('Promoção de Mercado');
  });

  it('chama onSelect ao clicar em um modelo', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<TemplatePicker selectedTemplateId="mercado" onSelect={onSelect} />);
    await user.click(screen.getByRole('button', { name: /Festa Junina/ }));
    expect(onSelect).toHaveBeenCalledWith('festa-junina');
  });

  it('cada botão tem atributo title com a descrição do modelo', () => {
    render(<TemplatePicker {...defaultProps} />);
    const mercadoButton = screen.getByRole('button', { name: /Promoção de Mercado/ });
    expect(mercadoButton).toHaveAttribute(
      'title',
      'Oferta rápida para mercado, quitanda, padaria ou loja de bairro.'
    );
  });

  it('os ícones dos modelos estão presentes com aria-hidden', () => {
    const { container } = render(<TemplatePicker {...defaultProps} />);
    const icons = container.querySelectorAll('.template-card__icon[aria-hidden="true"]');
    expect(icons.length).toBe(9);
  });
});
