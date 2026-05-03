import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Play, Heart, Video, Users, User, Film } from 'lucide-react';
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getSimilarMovies,
  getBackdropUrl,
  getImageUrl,
} from '../services/tmdb';
import { useAuth } from '../context/AuthContext';
import MovieRow from '../components/MovieRow';
import Loading from '../components/Loading';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [movieData, creditsData, videosData, similarData] =
          await Promise.all([
            getMovieDetails(id),
            getMovieCredits(id),
            getMovieVideos(id),
            getSimilarMovies(id),
          ]);

        setMovie(movieData);
        setCredits(creditsData);
        setSimilar(similarData.results || []);

        // Find a YouTube trailer
        const ytTrailer = videosData.results?.find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        );
        setTrailer(ytTrailer || null);
      } catch (error) {
        console.error('Failed to fetch movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loading text="Loading movie details..." />;
  if (!movie) {
    return (
      <div className="page page-padded">
        <div className="container" style={{ textAlign: 'center', paddingTop: 120 }}>
          <h2>Movie not found</h2>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const rating = movie.vote_average?.toFixed(1);
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : '';
  const year = movie.release_date?.split('-')[0];
  const cast = credits?.cast?.slice(0, 12) || [];
  const director = credits?.crew?.find((c) => c.job === 'Director');

  return (
    <div className="page detail" id="movie-detail-page">
      {/* Backdrop */}
      <div
        className="detail__backdrop"
        style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none' }}
      >
        <div className="detail__backdrop-gradient" />
      </div>

      {/* Main Info */}
      <div className="detail__main container">
        <div className="detail__poster animate-scale-in">
          {posterUrl ? (
            <img src={posterUrl} alt={movie.title} className="detail__poster-img" />
          ) : (
            <div className="detail__poster-placeholder"><Film size={48} /></div>
          )}
        </div>

        <div className="detail__info animate-fade-in-up">
          <div className="detail__meta">
            <div className="rating-badge">
              <Star className="star" size={14} fill="currentColor" /> {rating}
            </div>
            {year && <span className="detail__meta-item">{year}</span>}
            {runtime && <span className="detail__meta-item">{runtime}</span>}
          </div>

          <h1 className="detail__title">{movie.title}</h1>

          {movie.tagline && (
            <p className="detail__tagline">"{movie.tagline}"</p>
          )}

          <div className="detail__genres">
            {movie.genres?.map((genre) => (
              <span key={genre.id} className="detail__genre">
                {genre.name}
              </span>
            ))}
          </div>

          <p className="detail__overview">{movie.overview}</p>

          {director && (
            <p className="detail__director">
              <span className="detail__director-label">Director</span>
              {director.name}
            </p>
          )}

          <div className="detail__actions">
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id="detail-watch-trailer"
              >
                <Play size={18} fill="currentColor" /> Watch Trailer
              </a>
            )}
            {isAuthenticated && (
              <button
                onClick={() => toggleFavorite(movie.id)}
                className={`btn btn-secondary ${isFavorite(movie.id) ? 'detail__fav--active' : ''}`}
                id="detail-favorite"
              >
                <Heart size={18} fill={isFavorite(movie.id) ? 'currentColor' : 'none'} />
                {isFavorite(movie.id) ? 'Favorited' : 'Add to Favorites'}
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="detail__stats">
            <div className="detail__stat">
              <span className="detail__stat-value">{movie.vote_count?.toLocaleString()}</span>
              <span className="detail__stat-label">Votes</span>
            </div>
            <div className="detail__stat">
              <span className="detail__stat-value">{movie.popularity?.toFixed(0)}</span>
              <span className="detail__stat-label">Popularity</span>
            </div>
            {movie.revenue > 0 && (
              <div className="detail__stat">
                <span className="detail__stat-value">
                  ${(movie.revenue / 1_000_000).toFixed(0)}M
                </span>
                <span className="detail__stat-label">Revenue</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trailer Embed */}
      {trailer && (
        <div className="container detail__trailer-section">
          <h2 className="section-title">
            <Video size={22} className="section-title-icon" /> <span className="accent">Trailer</span>
          </h2>
          <div className="detail__trailer">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`${movie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="detail__trailer-iframe"
              id="detail-trailer-iframe"
            />
          </div>
        </div>
      )}

      {/* Cast */}
      {cast.length > 0 && (
        <div className="container detail__cast-section">
          <h2 className="section-title">
            <Users size={22} className="section-title-icon" /> <span className="accent">Cast</span>
          </h2>
          <div className="detail__cast">
            {cast.map((actor) => (
              <div key={actor.id} className="detail__actor">
                <div className="detail__actor-photo">
                  {actor.profile_path ? (
                    <img
                      src={getImageUrl(actor.profile_path, 'w185')}
                      alt={actor.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className="detail__actor-placeholder"><User size={32} /></div>
                  )}
                </div>
                <p className="detail__actor-name">{actor.name}</p>
                <p className="detail__actor-char">{actor.character}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Movies */}
      {similar.length > 0 && (
        <div className="container" style={{ marginTop: 48 }}>
          <MovieRow title="Similar" accentTitle="Movies" movies={similar} />
        </div>
      )}
    </div>
  );
};

export default MovieDetail;
