import useStore from '../store/useStore'

const NotesWidget = () => {
  const notes = useStore(state => state.notes)
  const setNotes = useStore(state => state.setNotes)

  return (
    <div className="bg-yellow-300 rounded-3xl p-8 h-[600px] flex flex-col">
      <h1 className="text-4xl font-bold mb-8">
        All Notes
      </h1>

      <textarea
        value={notes}
        onChange={e => setNotes(e.target.value)}
        className="
          flex-1
          w-full
          bg-transparent
          outline-none
          resize-none
          text-xl
          overflow-y-auto
          pr-2
        "
      />
    </div>
  )
}

export default NotesWidget
