import { isRouteErrorResponse, useRouteError } from "react-router";

/**
 * Rendered whenever a route throws. In development the message is shown; in
 * production it is hidden, because error text often leaks internals.
 */
export function RouteError() {
  const error = useRouteError();

  let title = "Something went wrong";
  let detail = "An unexpected error occurred. Try again.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    detail = typeof error.data === "string" ? error.data : detail;
  } else if (error instanceof Error && import.meta.env.DEV) {
    detail = error.message;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">{detail}</p>
      <a href="/" className="mt-6 inline-block text-blue-600 hover:underline dark:text-blue-400">
        Back home
      </a>
    </div>
  );
}
