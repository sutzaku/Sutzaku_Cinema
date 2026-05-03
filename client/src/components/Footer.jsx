import { Clapperboard, Github, Twitter, Instagram, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <div className="footer__logo">
            <Clapperboard className="footer__logo-icon" size={24} />
            <span className="footer__logo-text">
              Sutzaku<span className="accent">Cinema</span>
            </span>
          </div>
          <p className="footer__tagline">
            Discover, explore, and save your favorite movies.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Explore</h4>
            <a href="/" className="footer__link">Home</a>
            <a href="/search" className="footer__link">Search</a>
            <a href="/favorites" className="footer__link">Favorites</a>
            <a href="#" className="footer__link">Trending</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Account</h4>
            <a href="/login" className="footer__link">Login</a>
            <a href="/register" className="footer__link">Sign Up</a>
            <a href="/profile" className="footer__link">Profile</a>
            <a href="#" className="footer__link">Settings</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Legal</h4>
            <a href="#" className="footer__link">Terms of Service</a>
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Cookie Policy</a>
            <a href="#" className="footer__link">DMCA</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Connect</h4>
            <div className="footer__socials">
              <a href="https://github.com/sutzaku" className="footer__social-link"><Github size={20} /></a>
              <a href="#" className="footer__social-link"><Twitter size={20} /></a>
              <a href="https://www.instagram.com/afiqriramdhn/" className="footer__social-link"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div className="footer__newsletter">
            <h4 className="footer__col-title">Subscribe to Newsletter</h4>
            <p className="footer__newsletter-desc">Get the latest movie updates!</p>
            <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" className="footer__input" required />
              <button type="submit" className="btn btn-primary btn-sm footer__btn">
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Sutzaku Cinema. All rights reserved.
          </p>
          <p className="footer__tmdb">
            Powered by{' '}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__tmdb-link"
            >
              TMDB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
