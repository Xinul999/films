<script setup lang="ts">
import type {Film} from "@/api/generated/films.ts";

defineProps<{
  films: Film[]
}>()

defineEmits<{
  supprimerFilm: [id: number]
}>()

</script>

<template>
  <ul>
    <li v-for="film in films" :key="film.id">
      <strong>{{ film.titre }}</strong>
      ({{ film.annee }}) — {{ film.genre }}
    </li>
  </ul>
</template>

<style scoped>

</style>