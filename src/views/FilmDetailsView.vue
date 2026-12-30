<script setup lang="ts">
import {computed} from 'vue';
import { RouterLink } from 'vue-router';
import {type Film, useGetFilms} from "@/api/generated/films.ts";

const propsId = defineProps<{ id: string }>();
const { data: reponse, isPending } = useGetFilms();

const film = computed<Film | undefined>(() => {
  if(reponse.value?.status === 200){
    return reponse.value?.data.find(findFilm => findFilm.id === Number(propsId.id));
  }
  return undefined;
});
</script>

<template>
  <section>
    <p v-if="isPending">Chargement du film depuis le serveur...</p>
    <article v-if="film">
      <div class="film-liste">
        <figure>
            <img :src="film.img" :alt="film.titre" />
        </figure>
        <div class="film-info">
          <h2>{{ film.titre }}</h2>
          <p>{{film.genre}}</p>
          <p>{{film.annee}}</p>
        </div>
      </div>
      <div class="film-info">
        <h3>Information</h3>
        <p>{{film.synopsis}}</p>
      </div>
    </article>

    <p v-else>
      Film introuvable.
    </p>

    <p class="retour-catalogue">
      <RouterLink :to="{ name: 'catalogue' }">
        Retour au catalogue
      </RouterLink>
    </p>
  </section>
</template>
<style scoped>
section{
  display: grid;
  place-content: center;
}
img{
  width: var(--img-width);
  height: var(--img-height);
}
.film-info {
  max-width: 60rem;
}
.retour-catalogue {
  margin-block: 1rem;
}

.retour-catalogue a {
  position: relative;
  text-decoration: none;
}

.retour-catalogue a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background-color: black;
  transition: width 450ms ease-in-out;
}

.retour-catalogue a:hover::after {
  width: 100%;
}
</style>