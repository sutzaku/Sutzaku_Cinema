import { useState, useEffect } from 'react';
import { Heart, Film, Star, X } from 'lucide-react';
import { getMovieDetails, getImageUrl } from '../services/tmdb';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import './Favorites.css';

const Favorites = () => {
  const { favorites, toggleFavorite } = useAuth();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!favorites || favorites.length === 0) {
        setMovies([]);
        setLoading(false);
        return;
      }

      try {
        const moviePromises = favorites.map((id) => getMovieDetails(id));
        const movieData = await Promise.all(moviePromises);
        setMovies(movieData);
      } catch (error) {
        console.error('Failed to fetch favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [favorites]);

  if (loading) return <Loading text="Loading your favorites..." />;

  return (
    <div className="page page-padded favorites-page" id="favorites-page">
      <div className="container">
        <div className="favorites__header">
          <h1 className="favorites__title">
            My <span className="accent">Favorites</span>
          </h1>
          <p className="favorites__subtitle">
            {movies.length > 0
              ? `You have ${movies.length} favorite movie${movies.length !== 1 ? 's' : ''}`
              : 'Your collection is empty'}
          </p>
        </div>

        {movies.length === 0 ? (
          <div className="favorites__empty animate-fade-in">
            <Heart className="favorites__empty-icon" size={64} />
            <h3>No favorites yet</h3>
            <p>Start exploring and save movies you love!</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>
              Explore Movies
            </Link>
          </div>
        ) : (
          <div className="favorites__grid">
            {movies.map((movie) => (
              <div key={movie.id} className="favorites__card animate-fade-in-up">
                <Link to={`/movie/${movie.id}`} className="favorites__card-link">
                  <div className="favorites__poster">
                    {movie.poster_path ? (
                      <img
                        src={getImageUrl(movie.poster_path, 'w342')}
                        alt={movie.title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="favorites__poster-placeholder"><Film size={32} /></div>
                    )}
                  </div>
                  <div className="favorites__card-info">
                    <h3 className="favorites__card-title">{movie.title}</h3>
                    <p className="favorites__card-meta">
                      {movie.release_date?.split('-')[0]}
                      {movie.vote_average > 0 && (
                        <span> · <Star size={12} fill="currentColor" style={{ display: 'inline', verticalAlign: 'middle' }} /> {movie.vote_average.toFixed(1)}</span>
                      )}
                    </p>
                    <p className="favorites__card-overview">
                      {movie.overview?.slice(0, 100)}...
                    </p>
                  </div>
                </Link>
                <button
                  className="favorites__remove"
                  onClick={() => toggleFavorite(movie.id)}
                  aria-label="Remove from favorites"
                >
                  <X size={14} /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
