import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const TimerWidget = () => {
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const [running, setRunning] = useState(false)

  useEffect(() => {
    let timer

    if (running) {
      timer = setInterval(() => {
        if (
          hours === 0 &&
          minutes === 0 &&
          seconds === 0
        ) {
          setRunning(false)
          alert('Time Up')
        } else {
          decreaseTime()
        }
      }, 1000)
    }

    return () => clearInterval(timer)
  }, [running, hours, minutes, seconds])

  const decreaseTime = () => {
    if (seconds > 0) {
      setSeconds(prev => prev - 1)
    } else if (minutes > 0) {
      setMinutes(prev => prev - 1)
      setSeconds(59)
    } else if (hours > 0) {
      setHours(prev => prev - 1)
      setMinutes(59)
      setSeconds(59)
    }
  }

  const resetTimer = () => {
    setHours(0)
    setMinutes(0)
    setSeconds(0)
    setRunning(false)
  }

  return (
    <div className="bg-[#101010] rounded-2xl p-3 shadow-xl text-white">
      {/* Timer Circle */}
      <div className="flex justify-center mb-8">
        <div className="w-48 h-48 rounded-full border-[10px] border-green-400 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              {String(hours).padStart(2, '0')}:
              {String(minutes).padStart(2, '0')}:
              {String(seconds).padStart(2, '0')}
            </h1>

            <p className="text-gray-400 mt-2">
              Countdown Timer
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Hours */}
        <div className="text-center">
          <p className="mb-2 text-gray-400">Hours</p>

          <input
            type="number"
            min="0"
            value={hours}
            onChange={e =>
              setHours(Number(e.target.value))
            }
            className="w-full bg-[#1f1f1f] rounded-lg p-3 text-center outline-none"
          />
        </div>

        {/* Minutes */}
        <div className="text-center">
          <p className="mb-2 text-gray-400">Minutes</p>

          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={e =>
              setMinutes(Number(e.target.value))
            }
            className="w-full bg-[#1f1f1f] rounded-lg p-3 text-center outline-none"
          />
        </div>

        {/* Seconds */}
        <div className="text-center">
          <p className="mb-2 text-gray-400">Seconds</p>

          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={e =>
              setSeconds(Number(e.target.value))
            }
            className="w-full bg-[#1f1f1f] rounded-lg p-3 text-center outline-none"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-5">
        <button
          onClick={() => setRunning(true)}
          className="bg-green-500 hover:bg-green-400 p-4 rounded-full transition"
        >
          <Play size={22} />
        </button>

        <button
          onClick={() => setRunning(false)}
          className="bg-yellow-500 hover:bg-yellow-400 p-4 rounded-full transition"
        >
          <Pause size={22} />
        </button>

        <button
          onClick={resetTimer}
          className="bg-red-500 hover:bg-red-400 p-4 rounded-full transition"
        >
          <RotateCcw size={22} />
        </button>
      </div>
    </div>
  )
}

export default TimerWidget
