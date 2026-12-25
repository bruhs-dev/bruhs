import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="empty-state min-h-dvh px-6">
      <p className="text-eyebrow text-fg-tertiary">404</p>
      <h1 className="text-h1 text-fg text-balance">This page doesn't exist</h1>
      <p className="text-body-sm">
        Everything in Storage is on its first page. Start there to scan your
        disk.
      </p>
      <Link to="/" className="btn btn-primary mt-4">
        Go to Storage
      </Link>
    </main>
  );
}
