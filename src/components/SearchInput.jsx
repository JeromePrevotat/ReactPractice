function SearchInput({ searchQuery, setSearchQuery }) {
  
  const handleSearch = () => {}

	return (
		<form className="d-flex search-form" role="search" onSubmit={handleSearch}>
			<input
				className="form-control me-2 search-input"
				type="search"
				aria-label="Search"
        placeholder="Search movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
			/>
			<button className="btn btn-outline-light search-btn" type="submit">
				Search
			</button>
		</form>
	);
}
export default SearchInput;
