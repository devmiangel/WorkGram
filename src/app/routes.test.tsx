import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { describe, expect, it } from 'vitest';
import { routes } from './routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('rutas', () => {
  it('muestra la galería en /', async () => {
    renderAt('/');
    expect(await screen.findByRole('heading', { name: 'Mis diagramas' })).toBeInTheDocument();
  });

  it('muestra el editor en /d/:id', async () => {
    renderAt('/d/abc');
    expect(await screen.findByRole('heading', { name: 'Editor' })).toBeInTheDocument();
  });

  it('redirige las rutas desconocidas a la galería', async () => {
    renderAt('/no-existe');
    expect(await screen.findByRole('heading', { name: 'Mis diagramas' })).toBeInTheDocument();
  });
});
