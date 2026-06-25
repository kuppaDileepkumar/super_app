import { useEffect, useState } from 'react'
import { getMovieDetails } from '../services/movieApi'

const MovieModal = ({
  imdbID,
  closeModal,
}) => {
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    loadDetails()
  }, [])

  const loadDetails = async () => {
    const data =
      await getMovieDetails(imdbID)

    setMovie(data)
  }

  if (!movie) return null

  return (
    <div className="modal">
      <button onClick={closeModal}>
        X
      </button>

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <h2>{movie.Title}</h2>

      <p>{movie.Genre}</p>

      <p>{movie.Runtime}</p>

      <p>{movie.imdbRating}</p>

      <p>{movie.Plot}</p>

      <p>{movie.Actors}</p>
    </div>
  )
}

export default MovieModal
