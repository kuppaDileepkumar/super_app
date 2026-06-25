import { create } from 'zustand'

const useStore = create((set) => ({
  user: {
    name: '',
    username: '',
    email: '',
    mobile: '',
  },

  categories: [],

  notes: localStorage.getItem('notes') || '',

  setUser: (user) =>
    set({
      user,
    }),

  setCategories: (categories) =>
    set({
      categories,
    }),

  setNotes: (notes) => {
    localStorage.setItem('notes', notes)

    set({
      notes,
    })
  },
}))

export default useStore
