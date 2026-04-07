import MovieCard from "../Components/Movie";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../Services/Api";
const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // searchQuery is the value while setSearchQuery is the function of the usestate
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true); //to make the loading state true whehn the component is loading
        const movieData = searchQuery
          ? await searchMovies(searchQuery)
          : await getPopularMovies();
        setMovies(movieData);
      } catch (err) {
        setError("Failed to load Movies...");
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, [searchQuery]);

  const handlesearch = (e) => {
    e.preventDefault();
    // Search is handled on input change
  };
  return (
    <div className="home">
      <form onSubmit={handlesearch} className="search-home">
        <input
          type="text"
          placeholder="search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="search-button" type="submit">
          search
        </button>
      </form>
      <h3 className="recommend">Recommended Movies</h3>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};

export default Home;
