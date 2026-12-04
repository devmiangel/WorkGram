import { Link } from 'react-router';

export function EditorPage() {
  return (
    <main className="p-(--wg-space-8)">
      <h1 className="text-xl font-semibold">Editor</h1>
      <Link to="/" className="text-primary mt-(--wg-space-2) inline-block">
        Volver a mis diagramas
      </Link>
    </main>
  );
}
