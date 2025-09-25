const API_KEY = "7e029925"
const BASE_URL = "/api"

export const getMovieByTitle = async (title) => {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${title}&type=movie`);
    if (!response.ok) {
        throw new Error("Failed to fetch movie data");
    }
    else{
        const data = await response.json();
        return data.Search;
    }

}