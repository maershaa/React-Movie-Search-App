import { FaMoon, FaSun } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { HeaderWrapper } from './Header.styled.jsx';
import { ThemeContext } from '@/context';
import { useContext } from 'react';
import { FaLinkedin } from 'react-icons/fa';

const Header = () => {
  const context = useContext(ThemeContext); //Достаем данные из Context (theme, toggleTheme)
  // ❗ ручная защита от неправильного использования Context. если ты забыл обернуть приложение в <ThemeProvider>, то useContext(ThemeContext) вернёт null
  if (!context) {
    throw new Error('ThemeSwitcher must be used within ThemeProvider');
  }
  const { theme, toggleTheme } = context;

  return (
    <HeaderWrapper>
      <NavLink to="/" className="header__logo" aria-label="Go to homepage">
        <span className="logo-accent">Movie</span>Pulse
      </NavLink>

      <nav className="header__nav">
        <ul className="nav-list">
          <li className="nav-item ">
            <NavLink to={'/'}>
              {({ isActive }) => (
                <span className={isActive ? 'active' : ''}>Home</span>
              )}
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={'/movies'}>
              {({ isActive }) => (
                <span className={isActive ? 'active' : ''}>Movies</span>
              )}
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to={'/series'}>
              {({ isActive }) => (
                <span className={isActive ? 'active' : ''}>Series</span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="header__actions">
        <button onClick={toggleTheme}>
          {theme === 'dark' ? (
            <FaSun className="light" aria-hidden="true" />
          ) : (
            <FaMoon className="dark" aria-hidden="true" />
          )}
        </button>
        <a
          href="https://www.linkedin.com/in/valeriiayefremova/"
          className="user-profile"
          target="_blank" /* Открывать в новой вкладке */
          rel="noopener noreferrer" /* Безопасность при открытии внешних ссылок */
          aria-label="LinkedIn"
        >
          <FaLinkedin className="linkedIn-link" aria-hidden="true" />
        </a>
      </div>
    </HeaderWrapper>
  );
};

export { Header };
