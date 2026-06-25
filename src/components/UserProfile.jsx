import useStore from '../store/useStore'

const UserProfile = () => {
  const user = useStore(state => state.user)
  const categories = useStore(state => state.categories)

  return (
    <div className="bg-gradient-to-r from-[#5A4AE3] to-[#4C2EDB] rounded-3xl p-6 flex gap-6 shadow-lg min-h-[250px]">
      {/* Profile Image */}
      <div className="flex-shrink-0">
        <img
          src="https://i.pravatar.cc/200"
          alt="profile"
          className="w-32 h-40 rounded-[2rem] object-cover border-4 border-white"
        />
      </div>

      {/* User Details */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <p className="text-white text-xl">
            {user.name || 'KK Vinay'}
          </p>

          <p className="text-gray-200 text-lg">
            {user.email || 'vinay090@gmail.com'}
          </p>

          <h1 className="text-white text-5xl font-bold mt-2">
            {user.username || 'vinay060'}
          </h1>
        </div>

        {/* Category Tags */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          {categories.map(category => (
            <div
              key={category}
              className="bg-white/20 text-white px-4 py-2 rounded-full text-center"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserProfile
