import "../css/Moviecard.css";
const MovieCard = ({ movie }) => {
  console.log("Movie data:", movie);
  function onfavoriteclick() {
    alert("clicked");
  }
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button className="favorite-btn" onClick={onfavoriteclick}>
            ㅤ ♡ㅤ
          </button>
        </div>
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p>{movie.release_date}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
