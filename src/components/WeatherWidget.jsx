import { useEffect, useState } from 'react'
import { getWeather } from '../services/weatherApi'

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const data = await getWeather('Hyderabad')
      setWeather(data)
    } catch (error) {
      console.log(error)
    }
  }

  if (!weather) {
    return (
      <div className="bg-[#1c2354] rounded-3xl p-8 text-white">
        Loading Weather...
      </div>
    )
  }

  const currentDate = new Date().toLocaleDateString(
    'en-GB'
  )

  const currentTime = new Date().toLocaleTimeString(
    'en-US',
    {
      hour: '2-digit',
      minute: '2-digit',
    }
  )

  return (
    <div className="bg-[#10194e] rounded-3xl overflow-hidden shadow-lg gap-2">
      {/* Header */}
      <div className="bg-pink-500 text-white flex justify-between items-center px-6 py-3">
        <h2 className="text-2xl font-bold">
          {currentDate}
        </h2>

        <h2 className="text-2xl font-bold">
          {currentTime}
        </h2>
      </div>

      {/* Weather Info */}
      <div className="flex items-center justify-between px-6 py-8 text-white">
        {/* Condition */}
        <div className="text-center">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].main}
            className="w-16 h-16 mx-auto"
          />

          <p className="mt-2 capitalize">
            {weather.weather[0].description}
          </p>
        </div>

        {/* Temperature */}
        <div className="text-center border-x border-gray-500 px-8">
          <h1 className="text-5xl font-bold">
            {Math.round(weather.main.temp)}°C
          </h1>
        </div>

        {/* Wind */}
        <div className="text-center">
          <p className="text-xl font-semibold">
            {weather.wind.speed}
          </p>

          <p className="text-sm text-gray-300">
            Wind km/h
          </p>
        </div>

        {/* Humidity */}
        <div className="text-center">
          <p className="text-xl font-semibold">
            {weather.main.humidity}%
          </p>

          <p className="text-sm text-gray-300">
            Humidity
          </p>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-2 border-t border-gray-700">
        <div className="text-center py-4 text-white">
          <p className="text-lg font-semibold">
            {weather.main.pressure}
          </p>

          <p className="text-sm text-gray-400">
            Pressure
          </p>
        </div>

        <div className="text-center py-4 text-white border-l border-gray-700">
          <p className="text-lg font-semibold">
            {weather.main.feels_like.toFixed(1)}°C
          </p>

          <p className="text-sm text-gray-400">
            Feels Like
          </p>
        </div>
      </div>
    </div>
  )
}

export default WeatherWidget
