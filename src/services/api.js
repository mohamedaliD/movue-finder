const API_KEY = "dad4e347261428a9f370611c9b74622e";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`);
    if (!response.ok) throw new Error("Erreur lors de la récupération des films");
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=fr-FR`);
    if (!response.ok) throw new Error("Film introuvable");
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};