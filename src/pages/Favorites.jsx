import { useOutletContext } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { useContext } from "react";
import { FavoriteContext } from "../contexts/favoriteContext";

function Favorite() {
	const { favorites, addFavorite, removeFavorite, isFavorite } =
		useContext(FavoriteContext);
	return (
		<>
			{favorites.length === 0 ? (
				<div className="favorite-empty">
					<h2>No Favorites Yet</h2>
				</div>
			) : (
				<div className="favorite-movies">
					{favorites.map((movie) => (
						<MovieCard key={movie.imdbID} movie={movie} />
					))}
				</div>
			)}
		</>
	);
}

export default Favorite;
