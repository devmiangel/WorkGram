import { Navigate, type RouteObject } from 'react-router';

// Cada ruta se carga por separado: la galería no descarga el editor.
export const routes: RouteObject[] = [
  {
    path: '/',
    lazy: async () => ({
      Component: (await import('../features/gallery/GalleryPage')).GalleryPage,
    }),
    HydrateFallback: () => null,
  },
  {
    path: '/d/:id',
    lazy: async () => ({
      Component: (await import('../features/editor/EditorPage')).EditorPage,
    }),
    HydrateFallback: () => null,
  },
  { path: '*', element: <Navigate to="/" replace /> },
];
