import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store/useStore'

const Register = () => {
  const navigate = useNavigate()
  const setUser = useStore(state => state.setUser)

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    mobile: '',
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const temp = {}

    if (!formData.name.trim()) {
      temp.name = 'Name required'
    }

    if (!formData.username.trim()) {
      temp.username = 'Username required'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      temp.email = 'Invalid email'
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      temp.mobile = 'Mobile should be 10 digits'
    }

    setErrors(temp)

    return Object.keys(temp).length === 0
  }

  const onSubmit = e => {
    e.preventDefault()

    if (validate()) {
      setUser(formData)
      navigate('/categories')
    }
  }

  return (
  <div className="min-h-screen bg-black flex">
    {/* Left Section */}
    <div className="hidden lg:flex w-1/2 relative">

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-16">
        <h2 className="text-white text-5xl font-bold mb-4">
          Welcome to
        </h2>

        <h1 className="text-green-400 text-7xl font-extrabold mb-6">
          SUPER APP
        </h1>

        <p className="text-white text-2xl leading-relaxed max-w-md">
          All in One Dashboard for Weather,
          News, Movies, Notes & More!
        </p>
      </div>
    </div>

    {/* Right Section */}
    <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-[#1a1a1a] rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-white mb-2">
          Create Your Account
        </h1>

        <p className="text-gray-400 mb-8">
          Fill in your details to get started
        </p>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={e =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-green-400 outline-none"
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={e =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-green-400 outline-none"
            />

            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username}
              </p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={e =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-green-400 outline-none"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={e =>
                setFormData({
                  ...formData,
                  mobile: e.target.value,
                })
              }
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-green-400 outline-none"
            />

            {errors.mobile && (
              <p className="text-red-500 text-sm mt-1">
                {errors.mobile}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-400 hover:bg-green-300 text-black font-bold py-3 rounded-lg transition"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  </div>
)
}

export default Register
