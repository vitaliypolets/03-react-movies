import type { KeyboardEvent } from 'react';
import type { Movie } from '../../types/movie';
import css from './MovieGrid.module.css';

const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const FALLBACK_POSTER_URL =
  'https://placehold.co/500x750?text=No+Poster&font=roboto';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  const getPosterUrl = (posterPath: string): string => {
    return posterPath ? `${POSTER_BASE_URL}${posterPath}` : FALLBACK_POSTER_URL;
  };

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    movie: Movie
  ): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(movie);
    }
  };

  return (
    <ul className={css.grid}>
      {movies.map(movie => (
        <li key={movie.id}>
          <div
            className={css.card}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(movie)}
            onKeyDown={event => handleCardKeyDown(event, movie)}
          >
            <img
              className={css.image}
              src={getPosterUrl(movie.poster_path)}
              alt={movie.title}
              loading="lazy"
            />
            <h2 className={css.title}>{movie.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
}
