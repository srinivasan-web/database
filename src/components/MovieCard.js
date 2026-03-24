const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

const MovieCard = ({movie}) => {
  const {title, voteAverage, posterPath} = movie

  return (
    <div>
      <img src={IMAGE_URL + posterPath} alt={title} />
      <p>{title}</p>
      <p>{voteAverage}</p>

      <button type="button">View Details</button>
    </div>
  )
}

export default MovieCard
