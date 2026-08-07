import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App (fluxo principal)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renderiza os três passos do editor', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Escolha um modelo' })).toBeInTheDocument();
    expect(screen.getByLabelText('Título principal')).toBeInTheDocument();
    expect(screen.getByLabelText('Formato')).toBeInTheDocument();
  });

  it('lista os modelos disponíveis', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /Promoção de Mercado/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Festa Junina/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Card para Rede Social/ })).toBeInTheDocument();
  });

  it('aplicar um modelo preenche o título no editor', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Evento \/ Aniversário/ }));
    expect(screen.getByLabelText('Título principal')).toHaveValue('FESTA DE ANIVERSÁRIO');
  });

  it('editar o título atualiza o campo', async () => {
    const user = userEvent.setup();
    render(<App />);
    const title = screen.getByLabelText('Título principal');
    await user.clear(title);
    await user.type(title, 'MEU CARTAZ');
    expect(title).toHaveValue('MEU CARTAZ');
  });

  it('trocando o formato no select funciona', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText('Formato'), 'story');
    expect(screen.getByLabelText('Formato')).toHaveValue('story');
  });
});
