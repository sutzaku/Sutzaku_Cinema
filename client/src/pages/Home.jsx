import { useState, useEffect } from 'react';
import { Flame, Film, Star, Trophy } from 'lucide-react';
import { getTrending, getPopular, getTopRated, getNowPlaying } from '../services/tmdb';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { SkeletonRow } from '../components/Loading';
import './Home.css';

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [trendingData, popularData, topRatedData, nowPlayingData] =
          await Promise.all([
            getTrending(),
            getPopular(),
            getTopRated(),
            getNowPlaying(),
          ]);

        setTrending(trendingData.results);
        setPopular(popularData.results);
        setTopRated(topRatedData.results);
        setNowPlaying(nowPlayingData.results);

        // Pick a random trending movie for the hero banner
        const heroPool = trendingData.results.filter(
          (m) => m.backdrop_path && m.overview
        );
        if (heroPool.length > 0) {
          setHeroMovie(heroPool[Math.floor(Math.random() * Math.min(5, heroPool.length))]);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="page page-padded">
        <div className="container">
          <div className="home__hero-skeleton skeleton" style={{ height: '70vh', marginBottom: 48 }}></div>
          <SkeletonRow />
          <SkeletonRow />
          <SkeletonRow />
        </div>
      </div>
    );
  }

  return (
    <div className="page home" id="home-page">
      <HeroBanner movie={heroMovie} />

      <div className="container home__content">
        <MovieRow title={<><Flame size={20} /> Trending</>} accentTitle="This Week" movies={trending} />
        <MovieRow title={<><Film size={20} /> Now</>} accentTitle="Playing" movies={nowPlaying} />
        <MovieRow title={<><Star size={20} /> Popular</>} accentTitle="Movies" movies={popular} />
        <MovieRow title={<><Trophy size={20} /> Top</>} accentTitle="Rated" movies={topRated} />
      </div>
    </div>
  );
};

export default Home;
