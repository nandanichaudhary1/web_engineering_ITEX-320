
import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <NavLink to="/" className="mr-auto text-lg font-semibold text-fg">
            frontend-lab
          </NavLink>

          <NavLink to="/users" className="text-muted hover:text-fg">
            Users
          </NavLink>

          {user ? (
            <>
              <NavLink to="/profile" className="text-muted hover:text-fg">
                Profile
              </NavLink>

              <button
                onClick={logout}
                className="rounded-card border border-line px-3 py-2 text-fg"
              >
                Logout ({user.name})
              </button>
            </>
          ) : (
            <NavLink to="/login" className="text-muted hover:text-fg">
              Login
            </NavLink>
          )}

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-card border border-line px-3 py-2"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
        <p className="mt-6 text-sm text-muted">
          Viewport width: {width}px
        </p>
      </main>
    </>
  );
}
