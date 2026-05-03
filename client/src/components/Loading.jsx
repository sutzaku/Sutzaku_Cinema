import { Loader } from 'lucide-react';
import './Loading.css';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="loading" id="loading-spinner">
      <div className="loading__spinner">
        <div className="loading__ring"></div>
        <Loader className="loading__icon" size={24} />
      </div>
      <p className="loading__text">{text}</p>
    </div>
  );
};

export const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton skeleton-card__poster"></div>
    <div className="skeleton skeleton-card__title"></div>
    <div className="skeleton skeleton-card__year"></div>
  </div>
);

export const SkeletonRow = ({ count = 7 }) => (
  <div className="skeleton-row">
    <div className="skeleton skeleton-row__title"></div>
    <div className="skeleton-row__cards">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
);

export default Loading;
