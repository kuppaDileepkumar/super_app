import axios from 'axios'

const API_KEY = 'c700bacede6c14bc5d721a18dd5edf6c'

export const getWeather = async city => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  )

  return response.data
}