import { useNavigate } from 'react-router-dom'

import UserProfile from '../components/UserProfile'
import WeatherWidget from '../components/WeatherWidget'
import NotesWidget from '../components/NotesWidget'
import TimerWidget from '../components/TimerWidget'
import NewsWidget from '../components/NewsWidget'

const Dashboard = () => {
  const navigate = useNavigate()

  return (
    <div className="grid grid-cols-12 gap-6">
  <div className="col-span-4 flex flex-col gap-6">
    <UserProfile />
    <WeatherWidget />
  </div>

  <div className="col-span-4">
    <NotesWidget />
  </div>

  <div className="col-span-4 row-span-2">
    <NewsWidget />
  </div>

  <div className="col-span-8">
    <TimerWidget />
  </div>
</div>
  )
}

export default Dashboard