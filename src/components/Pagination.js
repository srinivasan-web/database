import React from 'react'
import {getPopularMoviesURL, getMovies} from '../api/tmdb'
import MovieCard from './MovieCard'

class Popular extends React.Component {
  componentDidMount() {
    getMovies(getPopularMoviesURL).then(res => {
      this.setState({
        movies: res.data.results,
      })
    })
  }

  render() {
    const {movies} = this.state
    return (
      <div>
        <h1>Popular</h1>

        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    )
  }
}

export default Popular
