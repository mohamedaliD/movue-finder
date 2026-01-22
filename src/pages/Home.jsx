import { useState, useEffect } from 'react';
import { getPopularMovies } from '../services/api'; 
import { Link } from 'react-router-dom';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await getPopularMovies();
        setMovies(data);
      } catch (err) {
        setError("Impossible de charger les films."); 
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <p>Chargement...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Cinéma Explorer</h1>

      {/* ÉLÉMENT DYNAMIQUE OBLIGATOIRE (Interaction) */}
      <input
        type="text"
        placeholder="Rechercher un film..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '10px', marginBottom: '20px', width: '100%', maxWidth: '400px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {filteredMovies.map(movie => (
          <div key={movie.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            {movie.poster_path && (
              <img 
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
                alt={movie.title} 
                style={{ width: '100%', borderRadius: '4px' }} 
              />
            )}
            <h3 style={{ fontSize: '1rem' }}>{movie.title}</h3>
            <Link to={`/movie/${movie.id}`}>Voir détails</Link>
          </div>
        ))}
      </div>
      {filteredMovies.length === 0 && <p>Aucun film ne correspond à votre recherche.</p>}
    </div>
  );
};

export default Home;