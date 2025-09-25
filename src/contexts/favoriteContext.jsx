import { createContext, useState } from "react";

const FavoriteContext = createContext();

function FavoriteProvider({ children }) {
	const [favorites, setFavorites] = useState([]);
	const addFavorite = (movie) => {
		setFavorites((prevFavorites) => [...prevFavorites, movie]);
	};
	const removeFavorite = (movieId) => {
		setFavorites((prevFavorites) =>
			prevFavorites.filter((movie) => movie.imdbID !== movieId)
		);
	};
	const isFavorite = (movieId) => {
		return favorites.some((movie) => movie.imdbID === movieId);
	};
	return (
		<>
			<FavoriteContext.Provider
				value={{ favorites, addFavorite, removeFavorite, isFavorite }}
			>
				{children}
			</FavoriteContext.Provider>
		</>
	);
}

export { FavoriteContext, FavoriteProvider };
