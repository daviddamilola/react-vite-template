import { Link, NavLink, Outlet } from "react-router";
import { env } from "@/lib/env";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
];

export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
          <Link to="/" className="font-semibold tracking-tight">
            {env.VITE_APP_NAME}
          </Link>
          <ul className="flex gap-4 text-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    isActive
                      ? "font-medium text-blue-600 dark:text-blue-400"
                      : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-neutral-200 px-4 py-6 text-center text-sm text-neutral-500 dark:border-neutral-800">
        Built from a template. Replace this footer.
      </footer>
    </div>
  );
}
