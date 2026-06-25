import axios from 'axios'

const API_KEY = 'b54fb537bc4847d3ad19505bea548943'

export const getNews = async () => {
  const response = await axios.get(
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
  )

  return response.data.articles
}
