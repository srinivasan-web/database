import axios from 'axios'

const API_KEY = '1760359a0189ff9538ce8f1fe09ebc04'

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

export const getPopularMoviesURL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`

export const topRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`

export const upcomingMoviesURL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`

export const searchMoviesURL = query =>
  `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`

export const getMovies = url => axios.get(url)
