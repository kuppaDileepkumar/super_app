import { useEffect, useState } from 'react'
import useStore from '../store/useStore'
import { searchMovies } from '../services/movieApi'

const Movies = () => {
  const categories = useStore(state => state.categories)
  const user = useStore(state => state.user)

  const [moviesByCategory, setMoviesByCategory] = useState({})

  useEffect(() => {
    loadMovies()
  }, [])

  const loadMovies = async () => {
    const result = {}

    for (const category of categories) {
      try {
        const movies = await searchMovies(category)
        result[category] = movies.slice(0, 4)
      } catch (error) {
        console.log(error)
      }
    }

    setMoviesByCategory(result)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#2b2b2b] to-[#8f8f8f] p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-[#72DB73] text-5xl font-bold">
          Super app
        </h1>

        <img
          src={user?.image || 'https://i.pravatar.cc/150'}
          alt="profile"
          className="w-16 h-16 rounded-full border-2 border-white"
        />
      </div>

      <h2 className="text-white text-4xl font-semibold mb-10">
        Entertainment according to your choice
      </h2>

      {Object.keys(moviesByCategory).map(category => (
        <div key={category} className="mb-12">
          <h3 className="text-gray-300 text-3xl font-semibold mb-5">
            {category}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {moviesByCategory[category]?.map(movie => (
              <div
                key={movie.imdbID}
                className="overflow-hidden rounded-xl hover:scale-105 transition duration-300 cursor-pointer"
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-48 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Movies