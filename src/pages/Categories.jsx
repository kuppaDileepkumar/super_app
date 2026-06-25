import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import useStore from '../store/useStore'
import { searchMovies } from '../services/movieApi'

const categoriesList = [
  {
    name: 'Action',
    color: 'bg-orange-600',
  },
  {
    name: 'Comedy',
    color: 'bg-green-600',
  },
  {
    name: 'Drama',
    color: 'bg-purple-300',
  },
  {
    name: 'Music',
    color: 'bg-red-600',
  },
  {
    name: 'Sports',
    color: 'bg-blue-500',
  },
  {
    name: 'Thriller',
    color: 'bg-sky-400',
  },
  {
    name: 'Fantasy',
    color: 'bg-pink-500',
  },
  {
    name: 'Romance',
    color: 'bg-green-700',
  },
]

const Categories = () => {
  const navigate = useNavigate()

  const setCategories = useStore(
    state => state.setCategories
  )

  const [selected, setSelected] = useState([])
  const [posters, setPosters] = useState({})

  useEffect(() => {
    loadPosters()
  }, [])

  const loadPosters = async () => {
    const moviePosters = {}

    try {
      await Promise.all(
        categoriesList.map(async category => {
          const movies = await searchMovies(
            category.name
          )

          if (
            movies &&
            movies.length > 0 &&
            movies[0].Poster !== 'N/A'
          ) {
            moviePosters[category.name] =
              movies[0].Poster
          }
        })
      )

      setPosters(moviePosters)
    } catch (error) {
      console.log(error)
    }
  }

  const toggleCategory = category => {
    if (selected.includes(category)) {
      setSelected(
        selected.filter(item => item !== category)
      )
    } else {
      setSelected([...selected, category])
    }
  }

  const continueHandler = () => {
    setCategories(selected)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-black text-white px-8 lg:px-20 py-10">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left Section */}
        <div className="flex flex-col justify-center">
          <h1 className="text-[#72DB73] text-6xl font-bold mb-10">
            Super App
          </h1>

          <h2 className="text-5xl lg:text-7xl font-bold leading-tight mb-10">
            Choose your
            <br />
            entertainment
            <br />
            category
          </h2>

          <div className="flex flex-wrap gap-4 mb-6">
            {selected.map(item => (
              <div
                key={item}
                className="bg-green-600 px-5 py-3 rounded-full flex items-center gap-3"
              >
                <span>{item}</span>

                <button
                  onClick={() =>
                    toggleCategory(item)
                  }
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {selected.length < 3 && (
            <p className="text-red-500 text-xl">
              ⚠ Minimum 3 category required
            </p>
          )}
        </div>

        {/* Right Section */}
        <div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {categoriesList.map(category => (
              <div
                key={category.name}
                onClick={() =>
                  toggleCategory(category.name)
                }
                className={`
                  cursor-pointer
                  rounded-3xl
                  p-4
                  h-[220px]
                  relative
                  transition-all
                  duration-300
                  hover:scale-105
                  ${category.color}
                  ${
                    selected.includes(
                      category.name
                    )
                      ? 'ring-4 ring-green-500'
                      : ''
                  }
                `}
              >
                <h3 className="text-white text-3xl font-medium">
                  {category.name}
                </h3>

                {posters[category.name] ? (
                  <img
                    src={posters[category.name]}
                    alt={category.name}
                    className="
                      absolute
                      bottom-4
                      left-4
                      right-4
                      h-[100px]
                      w-[calc(100%-32px)]
                      object-cover
                      rounded-xl
                    "
                  />
                ) : (
                  <div
                    className="
                      absolute
                      bottom-4
                      left-4
                      right-4
                      h-[100px]
                      w-[calc(100%-32px)]
                      rounded-xl
                      bg-black/20
                      flex
                      items-center
                      justify-center
                    "
                  >
                    Loading...
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-12">
            <button
              disabled={selected.length < 3}
              onClick={continueHandler}
              className={`
                px-10
                py-4
                rounded-full
                text-xl
                font-semibold
                transition-all
                ${
                  selected.length >= 3
                    ? 'bg-green-600 hover:bg-green-500'
                    : 'bg-gray-600 cursor-not-allowed'
                }
              `}
            >
              Next Page
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories