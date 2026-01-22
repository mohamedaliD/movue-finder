import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/api';

const MovieDetails = () => {
  const { id } = useParams(); // Récupère l'ID du film depuis l'URL
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getMovieDetails(id);
        if (data) {
          setMovie(data);
        } else {
          setError("Film introuvable.");
        }
      } catch (err) {
        setError("Erreur lors de la récupération des détails.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // Logique dynamique : Ajouter à la Watchlist
  const handleAddToWatchlist = () => {
    // 1. Récupérer la liste existante dans le localStorage
    const currentWatchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    
    // 2. Vérifier si le film est déjà présent pour éviter les doublons
    const isAlreadyInList = currentWatchlist.find(m => m.id === movie.id);
    
    if (!isAlreadyInList) {
      const newWatchlist = [...currentWatchlist, movie];
      localStorage.setItem('watchlist', JSON.stringify(newWatchlist));
      alert(`${movie.title} a été ajouté à votre liste !`);
    } else {
      alert("Ce film est déjà dans votre watchlist.");
    }
  };

  if (loading) return <p style={{ padding: '20px' }}>Chargement des détails...</p>;
  if (error) return <p style={{ padding: '20px', color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{movie.title}</h1>
      
      <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>
        {/* Affichage de l'affiche du film */}
        {movie.poster_path && (
          <img 
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
            alt={movie.title} 
            style={{ borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
          />
        )}

        <div style={{ flex: 1 }}>
          <p><strong>Date de sortie :</strong> {movie.release_date}</p>
          <p><strong>Note :</strong> ⭐ {movie.vote_average.toFixed(1)} / 10</p>
          <h3 style={{ marginTop: '20px' }}>Synopsis</h3>
          <p style={{ lineHeight: '1.6', color: '#444' }}>{movie.overview || "Aucun synopsis disponible."}</p>
          
          {/* ÉLÉMENT DYNAMIQUE OBLIGATOIRE (Interaction) */}
          <button 
            onClick={handleAddToWatchlist}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              backgroundColor: '#e50914',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ❤️ Ajouter à ma Watchlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;