import Constants from 'expo-constants';

const API_KEY = Constants.expoConfig.extra.omdbApiKey;
const BASE_URL = 'http://www.omdbapi.com/';

export const searchMovies = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}?s=${encodeURIComponent(query)}&page=${page}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === 'True') {
      return {
        movies: data.Search,
        totalResults: parseInt(data.totalResults),
        success: true,
      };
    } else {
      return {
        movies: [],
        totalResults: 0,
        success: false,
        error: data.Error,
      };
    }
  } catch (error) {
    return {
      movies: [],
      totalResults: 0,
      success: false,
      error: 'Network error occurred',
    };
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await fetch(
      `${BASE_URL}?i=${imdbID}&plot=full&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === 'True') {
      return {
        movie: data,
        success: true,
      };
    } else {
      return {
        movie: null,
        success: false,
        error: data.Error,
      };
    }
  } catch (error) {
    return {
      movie: null,
      success: false,
      error: 'Network error occurred',
    };
  }
};