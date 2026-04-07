const API_KEY = "2b30f5fad9ace1a959bc91d530a376be"
const BASE_URL = "https://api.themoviedb.org"

export const getPopularMovies = async() =>{
    const response = await fetch (`${BASE_URL}/3/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
}

export const searchMovies= async(query) =>{
    const response = await fetch (`${BASE_URL}/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}
