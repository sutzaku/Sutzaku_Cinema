import { useState, useEffect, useCallback } from 'react';
import { Search as SearchIcon, X, Film, SearchX } from 'lucide-react';
import { searchMovies } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import './Search.css';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const performSearch = useCallback(async (searchQuery, pageNum = 1) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const data = await searchMovies(searchQuery, pageNum);
      if (pageNum === 1) {
        setResults(data.results);
      } else {
        setResults((prev) => [...prev, ...data.results]);
      }
      setTotalPages(data.total_pages);
      setSearched(true);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    const timer = setTimeout(() => {
      setPage(1);
      performSearch(query, 1);
    }, 500);

    return () => clearTimeout(timer);
  }, [query, performSearch]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    performSearch(query, nextPage);
  };

  return (
    <div className="page page-padded search-page" id="search-page">
      <div className="container">
        <div className="search__header">
          <h1 className="search__title">
            Search <span className="accent">Movies</span>
          </h1>
          <p className="search__subtitle">
            Find your next favorite movie
          </p>
        </div>

        <div className="search__bar">
          <SearchIcon className="search__icon" size={20} />
          <input
            type="text"
            className="search__input"
            placeholder="Search for movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            id="search-input"
          />
          {query && (
            <button
              className="search__clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {loading && results.length === 0 && (
          <Loading text="Searching movies..." />
        )}

        {searched && results.length === 0 && !loading && (
          <div className="search__empty animate-fade-in">
            <SearchX className="search__empty-icon" size={64} />
            <h3>No movies found</h3>
            <p>Try a different search term</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="search__results animate-fade-in">
            <p className="search__count">
              Showing results for "<span className="accent">{query}</span>"
            </p>
            <div className="movie-grid">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {page < totalPages && (
              <div className="search__load-more">
                <button
                  className="btn btn-secondary"
                  onClick={loadMore}
                  disabled={loading}
                  id="search-load-more"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </div>
        )}

        {!searched && !loading && (
          <div className="search__prompt animate-fade-in">
            <Film className="search__prompt-icon" size={64} />
            <p>Start typing to search for movies</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
