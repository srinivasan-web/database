import {Component} from 'react'

const API_KEY = '1760359a0189ff9538ce8f1fe09ebc04'
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

class MovieDetails extends Component {
  state = {movie: {}, cast: []}

  componentDidMount() {
    const {match} = this.props
    const {id} = match.params

    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        this.setState({movie: data})
      })

    fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        this.setState({cast: data.cast.slice(0, 10)})
      })
  }

  render() {
    const {movie, cast} = this.state
    const {title, overview, posterPath} = movie

    return (
      <div>
        <h1>{title}</h1>

        <img src={IMAGE_URL + posterPath} alt={title} />

        <p>{overview}</p>

        <h2>Cast</h2>

        {cast.map(actor => (
          <div key={actor.id}>
            <p>{actor.name}</p>
            <p>{actor.character}</p>
          </div>
        ))}
      </div>
    )
  }
}

export default MovieDetails
