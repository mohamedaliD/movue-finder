import { useState, useEffect } from 'react';

const Watchlist = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('watchlist')) || [];
    setFavorites(data);
  }, []);

  const removeMovie = (id) => {
    const updatedList = favorites.filter(movie => movie.id !== id);
    setFavorites(updatedList);
    localStorage.setItem('watchlist', JSON.stringify(updatedList));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Ma Watchlist ({favorites.length} films)</h1> {/* Compteur  */}
      
      {favorites.length === 0 ? (
        <p>Votre liste est vide.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {favorites.map(movie => (
            <div key={movie.id} style={{ border: '1px solid #ddd', padding: '10px' }}>
              <h3>{movie.title}</h3>
              <button onClick={() => removeMovie(movie.id)}>Supprimer</button> {/* Dynamique  */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;