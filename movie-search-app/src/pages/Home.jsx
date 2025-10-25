import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [heroIndex, setHeroIndex] = useState(0); // index of current hero movie

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // Fetch popular movies when component loads
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results || []);
      })
      .catch(err => console.error(err));
  }, []);

  // Change slider movie every 3 seconds
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setHeroIndex(prevIndex => (prevIndex + 1) % movies.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [movies]);

  const searchMovies = () => {
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
    )
      .then(res => res.json())
      .then(data => setMovies(data.results || []))
      .catch(err => console.error(err));
  };

  const heroMovie = movies[heroIndex];

  return (
    <div className="home">
      <div
        className="slider"
        style={{
          backgroundImage: heroMovie
            ? `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`
            : "linear-gradient(to right, #000, #333)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1s ease-in-out",
        }}
      >
        <h1>Welcome to Benjaz4K Movie Search</h1>
        <button>Get Started</button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      <div className="movie-grid">
        {movies?.length > 0 ? (
          movies.map(movie => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>Loading movies...</p>
        )}
      </div>
    </div>
  );
}

export default Home;
