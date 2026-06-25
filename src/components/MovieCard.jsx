import { useState } from 'react'
import MovieModal from './MovieModal'

const MovieCard = ({ movie }) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        onClick={() => setOpen(true)}
      >
        <img
          src={movie.Poster}
          alt={movie.Title}
        />

        <h4>{movie.Title}</h4>
      </div>

      {open && (
        <MovieModal
          imdbID={movie.imdbID}
          closeModal={() => setOpen(false)}
        />
      )}
    </>
  )
}

export default MovieCard
