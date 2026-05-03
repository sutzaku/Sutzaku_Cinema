import { Link } from 'react-router-dom';
import { Film, Star, Heart } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';
import { useAuth } from '../context/AuthContext';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const year = movie.release_date?.split('-')[0] || '';
  const rating = movie.vote_average?.toFixed(1);
  const posterUrl = getImageUrl(movie.poster_path, 'w342');

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleFavorite(movie.id);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card" id={`movie-card-${movie.id}`}>
      <div className="movie-card__poster">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            loading="lazy"
            className="movie-card__img"
          />
        ) : (
          <div className="movie-card__placeholder">
            <Film size={40} />
          </div>
        )}

        <div className="movie-card__overlay">
          <p className="movie-card__overview">
            {movie.overview?.slice(0, 120)}
            {movie.overview?.length > 120 ? '...' : ''}
          </p>
          <span className="btn btn-primary btn-sm">View Details</span>
        </div>

        {rating > 0 && (
          <div className="rating-badge movie-card__rating">
            <Star className="star" size={12} fill="currentColor" /> {rating}
          </div>
        )}

        {isAuthenticated && (
          <button
            className={`movie-card__fav ${isFavorite(movie.id) ? 'active' : ''}`}
            onClick={handleFavorite}
            aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={16} fill={isFavorite(movie.id) ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <span className="movie-card__year">{year}</span>
      </div>
    </Link>
  );
};

export default MovieCard;
