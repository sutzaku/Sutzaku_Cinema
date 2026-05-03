import { Link } from 'react-router-dom';
import { Star, Play, Heart } from 'lucide-react';
import { getBackdropUrl } from '../services/tmdb';
import { useAuth } from '../context/AuthContext';
import './HeroBanner.css';

const HeroBanner = ({ movie }) => {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();

  if (!movie) return null;

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const rating = movie.vote_average?.toFixed(1);

  const handleFavorite = async (e) => {
    e.preventDefault();
    await toggleFavorite(movie.id);
  };

  return (
    <section
      className="hero"
      style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none' }}
      id="hero-banner"
    >
      <div className="hero__gradient" />
      <div className="hero__content container">
        <div className="hero__text animate-fade-in-up">
          <div className="hero__meta">
            <div className="rating-badge">
              <Star className="star" size={14} fill="currentColor" /> {rating}
            </div>
            <span className="hero__year">
              {movie.release_date?.split('-')[0]}
            </span>
          </div>

          <h1 className="hero__title">{movie.title}</h1>

          <p className="hero__overview">
            {movie.overview?.slice(0, 250)}
            {movie.overview?.length > 250 ? '...' : ''}
          </p>

          <div className="hero__actions">
            <Link to={`/movie/${movie.id}`} className="btn btn-primary" id="hero-view-details">
              <Play size={18} fill="currentColor" /> View Details
            </Link>
            {isAuthenticated && (
              <button
                onClick={handleFavorite}
                className={`btn btn-secondary ${isFavorite(movie.id) ? 'hero__fav--active' : ''}`}
                id="hero-favorite"
              >
                <Heart size={18} fill={isFavorite(movie.id) ? 'currentColor' : 'none'} />
                {isFavorite(movie.id) ? 'Favorited' : 'Add to Favorites'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
