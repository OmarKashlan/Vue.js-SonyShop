import { defineStore } from 'pinia'


export const useFavStore = defineStore('Fav', {
  state: () => ({
    items: []
  }),
  getters: {
    //
  },
  actions: {
    addToFav(item) {
      this.items.push(item)
    },
    deleteItem(index) {
      this.items.splice(index, 1)
    },
  },
  persist: true,
})
