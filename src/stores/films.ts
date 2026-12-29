import { defineStore } from 'pinia'

export const useFilmsStore = defineStore('films',{
    state: () =>({
        films: undefined
    }),
    actions: {
        async api() {

        }
    }
})