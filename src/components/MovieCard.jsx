import { useContext } from "react";
import { FavoriteContext } from "../contexts/favoriteContext";

function MovieCard({ movie }) {
	const { addFavorite, removeFavorite, isFavorite } = useContext(FavoriteContext);
	return (
		<>
			<div className="movie-card">
				<div className="movie-poster-container">
					<img
						className="movie-poster"
						src={movie.Poster}
						alt={movie.Title}
					/>
					<div className="movie-overlay">
						<button
							className="favorite-btn"
							onClick={isFavorite(movie.imdbID) ?
								() => removeFavorite(movie.imdbID)
								:
								() => addFavorite(movie)}
						>
							{isFavorite(movie.imdbID) ? "★" : "☆"}
						</button>
					</div>
				</div>
                <div className="movie-info">
                    <h2 className="movie-title">{movie.Title}</h2>
                    <p className="release-date">
                        Release Date: {movie.Year}
                    </p>
                </div>
			</div>
		</>
	);
}

export default MovieCard;