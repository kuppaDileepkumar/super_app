import axios from 'axios'

const API_KEY = '1584092'

export const searchMovies = async query => {
  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  )

  return response.data.Search || []
}

export const getMovieDetails = async id => {
  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  )

  return response.data
}