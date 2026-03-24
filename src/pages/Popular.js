import {Component} from 'react'
import MovieCard from '../components/MovieCard'

const API_KEY = '1760359a0189ff9538ce8f1fe09ebc04'

class Popular extends Component {
  state = {movies: []}

  componentDidMount() {
    this.getMovies()
  }

  getMovies = async () => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
      )

      const data = await response.json()

      const updatedMovies = (data.results || []).map(movie => ({
        id: movie.id,
        title: movie.title,
        voteAverage: movie.vote_average,
        posterPath: movie.poster_path,
      }))

      this.setState({movies: updatedMovies})
    } catch (error) {
      this.setState({movies: []})
    }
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
