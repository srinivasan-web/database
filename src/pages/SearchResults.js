import {Component} from 'react'
import MovieCard from '../components/MovieCard'

const API_KEY = '1760359a0189ff9538ce8f1fe09ebc04'

class SearchResults extends Component {
  state = {movies: []}

  componentDidMount() {
    this.fetchMovies()
  }

  componentDidUpdate(prevProps) {
    const {match} = this.props
    const {query} = match.params

    if (prevProps.match.params.query !== query) {
      this.fetchMovies()
    }
  }

  fetchMovies = async () => {
    const {match} = this.props
    const {query} = match.params

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
      )

      const data = await response.json()

      const updatedMovies = (data.results || []).map(movie => ({
        id: movie.id,
        title: movie.title,
        voteAverage: movie.vote_average,
        posterPath: movie.poster_path,
      }))

      this.setState({movies: updatedMovies})
    } catch {
      this.setState({movies: []})
    }
  }

  render() {
    const {movies} = this.state

    return (
      <div>
        <h1>Search Results</h1>

        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    )
  }
}

export default SearchResults
