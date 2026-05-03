import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import './MovieRow.css';

const MovieRow = ({ title, movies, accentTitle }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="movie-row">
      <h2 className="section-title">
        {accentTitle ? (
          <>
            {title} <span className="accent">{accentTitle}</span>
          </>
        ) : (
          title
        )}
      </h2>

      <div className="movie-row__container">
        <button
          className="movie-row__arrow movie-row__arrow--left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="movie-row__scroll" ref={scrollRef}>
          {movies.map((movie) => (
            <div className="movie-row__item" key={movie.id}>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        <button
          className="movie-row__arrow movie-row__arrow--right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default MovieRow;
