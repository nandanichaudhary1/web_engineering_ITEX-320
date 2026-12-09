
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
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>{' '}
          <NavLink to="/users">Users</NavLink>{' '}

          {user ? (
            <>
              <NavLink to="/profile">Profile</NavLink>{' '}
              <button onClick={logout}>Logout ({user.name})</button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}

          <button onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
        <p>Viewport width: {width}px</p>
      </main>
    </>
  );
}
