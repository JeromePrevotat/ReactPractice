import { Link } from "react-router-dom";
import SearchInput from "./SearchInput";

function Navbar({ searchQuery, setSearchQuery }) {
	return (
		<nav
			className="navbar bg-dark border-bottom border-body"
			data-bs-theme="dark"
		>
			<div className="container-fluid">
				<Link className="navbar-brand" to="/">
					Home
				</Link>
				<div className="navbar-links">
					<Link className="navbar-link" to="/favorites">
						Favorites
					</Link>
				</div>
				<SearchInput
					searchQuery={searchQuery}
					setSearchQuery={setSearchQuery}
				/>
			</div>
		</nav>
	);
}

export default Navbar;
