import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import '../ui/styles.css';
import { routes } from './routes';
import { followSystemTheme } from './theme';

const root = document.getElementById('root');
if (!root) throw new Error('No se encontró el elemento #root');

followSystemTheme();

createRoot(root).render(
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>,
);
