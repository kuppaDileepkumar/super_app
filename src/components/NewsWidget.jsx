import { useEffect, useState } from 'react'
import { getNews } from '../services/newsApi'
import { useNavigate } from 'react-router-dom'

const NewsWidget = () => {
  const [news, setNews] = useState([])
  const [current, setCurrent] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    loadNews()
  }, [])

  useEffect(() => {
    if (!news.length) return

    const timer = setInterval(() => {
      setCurrent(prev =>
        prev === news.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(timer)
  }, [news])

  const loadNews = async () => {
    try {
      const data = await getNews()
      setNews(data.slice(0, 10))
    } catch (error) {
      console.log(error)
    }
  }

  if (!news.length) {
    return (
      <div className="bg-white rounded-3xl h-[820px] flex items-center justify-center">
        Loading...
      </div>
    )
  }

  const article = news[current]

  return (
    <div className="bg-white rounded-3xl overflow-hidden h-[1000px] flex flex-col shadow-xl">
      {/* Image */}
      <div className="relative h-[900px]">
        <img
          src={
            article.urlToImage ||
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'
          }
          alt={article.title}
          className="w-full h-full object-cover"
        />

        {/* Black Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-6">
          <h2 className="text-white text-4xl font-semibold leading-tight">
            {article.title}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-end flex-1 p-8">
        <p className="text-gray-800 text-lg leading-10">
          {article.description ||
            article.content ||
            'No description available'}
        </p>

        {/* Browse Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={() => navigate('/movies')}
            className="
              bg-green-600
              hover:bg-green-500
              text-white
              px-12
              py-3
              rounded-full
              text-2xl
              font-medium
              transition
            "
          >
            Browse
          </button>
        </div>
      </div>
    </div>
  )
}

export default NewsWidget
