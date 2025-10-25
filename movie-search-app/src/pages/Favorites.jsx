import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(saved);
  }, []);

  return (
    <div className="favorites-page">
      <h2>Your Favorite Movies</h2>
      <div className="movie-grid">
        {favorites.length > 0 ? (
          favorites.map(movie => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>No favorites yet.</p>
        )}
      </div>
    </div>
  );
}

export default Favorites; // ✅ This is the default export
