import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="space-y-4">
      <p className="text-sm font-medium text-neutral-500">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <Link to="/" className="inline-block text-blue-600 hover:underline dark:text-blue-400">
        Back home
      </Link>
    </section>
  );
}
