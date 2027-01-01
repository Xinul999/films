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
      <article>
        <div class="film-liste">
          <figure>
            <RouterLink :to="{ name: 'film-details', params: { id: film.id } }">
              <img :src="film.img" :alt="film.titre" />
            </RouterLink>
          </figure>
          <div class="film-info">
            <h2>{{ film.titre }}</h2>
            <p>Genre: {{film.genre}}</p>
            <p>Annee: {{film.annee}}</p>
            <p>Durée : {{film.duree}}</p>
            <p>Réalisateur : {{film.realisateur}}</p>
          </div>
        </div>
        <div class="film-info">
          <h3>Information</h3>
          <p>{{film.synopsis}}</p>
        </div>
      </article>
    </li>
  </ul>
</template>

<style scoped>

img{
  width: var(--small-img-width);
  height: var(--small-img-height);
}

</style>