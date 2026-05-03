import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clapperboard, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo" id="nav-logo">
          <Clapperboard className="navbar__logo-icon" size={28} />
          <span className="navbar__logo-text">
            Sutzaku<span className="accent">Cinema</span>
          </span>
        </Link>

        <button
          className={`navbar__hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="nav-hamburger"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
          <div className="navbar__links">
            <Link
              to="/"
              className={`navbar__link ${location.pathname === '/' ? 'active' : ''}`}
              id="nav-home"
            >
              Home
            </Link>
            <Link
              to="/search"
              className={`navbar__link ${location.pathname === '/search' ? 'active' : ''}`}
              id="nav-search"
            >
              Search
            </Link>
            {isAuthenticated && (
              <Link
                to="/favorites"
                className={`navbar__link ${location.pathname === '/favorites' ? 'active' : ''}`}
                id="nav-favorites"
              >
                Favorites
              </Link>
            )}
          </div>

          <div className="navbar__auth">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="navbar__user" id="nav-profile">
                  <div className="navbar__avatar">
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <span className="navbar__username">{user?.username}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary btn-sm"
                  id="nav-logout"
                >
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm" id="nav-login">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" id="nav-register">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
