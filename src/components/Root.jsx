import { Outlet } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { getMovieByTitle } from "../api/api";
import { FavoriteProvider } from "../contexts/favoriteContext";

function Root() {
	const [searchQuery, setSearchQuery] = useState("");
	const [movies, setMovies] = useState({
		loading: false,
		data: null,
		error: null,
	});
	let timeoutId = useRef(null);
	useEffect(() => {
		clearTimeout(timeoutId.current);
		if (searchQuery.trim() !== "") {
			setMovies({ loading: true, data: null, error: null });
			timeoutId.current = setTimeout(() => {
				const fetchData = async () => {
					try {
						const data = await getMovieByTitle(searchQuery.trim());
						setMovies({ loading: false, data: data, error: null });
					} catch (error) {
						console.log(error);
						setMovies({
							loading: false,
							data: null,
							error: error.message,
						});
					}
				};
				fetchData();
			}, 2000);
		} else setMovies({ loading: false, data: [], error: null });
		return () => clearTimeout(timeoutId.current);
	}, [searchQuery]);
	return (
		<>
			<Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
			<main className="content">
				<Sidebar />
				<FavoriteProvider>
					<Outlet context={{ searchQuery, setSearchQuery, movies }} />
				</FavoriteProvider>
			</main>
		</>
	);
}
export default Root;
