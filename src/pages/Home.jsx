import MovieCard from "../components/MovieCard";
import { useOutletContext } from "react-router-dom";

function Home() {
	// const movies = [
	// 	{ id: 1, title: "Inception", releaseDate: "2010-07-16", url: "#" },
	// 	{ id: 2, title: "Interstellar", releaseDate: "2014-11-07", url: "#" },
	// 	{ id: 3, title: "Dunkirk", releaseDate: "2017-07-21", url: "#" },
	// 	{ id: 4, title: "Tenet", releaseDate: "2020-08-26", url: "#" },
	// 	{ id: 5, title: "Oppenheimer", releaseDate: "2023-07-21", url: "#" },
	// 	{
	// 		id: 6,
	// 		title: "The Dark Knight",
	// 		releaseDate: "2008-07-18",
	// 		url: "#",
	// 	},
	// ];

	// const { searchQuery, movies } = useOutletContext();
	const { movies } = useOutletContext();
	return (
		<>
			<div className="home">
				{movies.loading && <p>Loading...</p>}
				{movies.error && <p>Error: {movies.error}</p>}
				<div className="movie-grid">
					{movies.data !== null &&
						movies.data.map((movie) => {
							return (
								<MovieCard key={movie.imdbID} movie={movie} />
							);
						})}
				</div>
			</div>
		</>
	);
}

export default Home;
