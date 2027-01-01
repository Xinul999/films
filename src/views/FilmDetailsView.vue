<script setup lang="ts">
import {computed} from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import {
  type Film,
  useGetFilms,
  useDeleteFilm,
  getGetFilmsQueryKey,
  type getFilmsResponse
} from "@/api/generated/films.ts";
import Bouton from "@/components/Bouton.vue";
import { useQueryClient } from '@tanstack/vue-query';
import {NSpin} from "naive-ui";

const propsId = defineProps<{ id: string }>();
const { data: reponse, isPending } = useGetFilms();

const queryClient = useQueryClient();
const { mutateAsync: supprimerFilm } = useDeleteFilm();

const router = useRouter();

const film = computed<Film | undefined>(() => {
  if(reponse.value?.status === 200){
    return reponse.value?.data.find(findFilm => findFilm.id === Number(propsId.id));
  }
  return undefined;
});

const editer = () => {

};

const supprimer = async (id: number) => {
  try {
    const resultat = await supprimerFilm({id});
    if (resultat.status !== 204) {
      console.log(`Erreur la suppression n'a pas été effectué ${resultat.status}`);
    } else {
      const queryKey = getGetFilmsQueryKey();
      await queryClient.cancelQueries({queryKey, exact: true});
      queryClient.setQueryData<getFilmsResponse>(queryKey, (oldData) => {
        if (!oldData || oldData.status !== 200) {
          return oldData;
        }
        return {
          ...oldData,
          data: oldData.data.filter(film => film.id !== id),
        }
      });
      await router.push({name: 'accueil'});
      console.info(`Suppression ID ${id} - ${resultat.status}`);
    }
  }catch(error){
    console.error(`Erreur : ${error}`);
  }
}
</script>

<template>
  <section>
    <p v-if="isPending" class="flex-container">Chargement des films depuis le serveur  <NSpin/></p>
    <article v-if="film">
      <div class="film-liste">
        <figure>
            <img :src="film.img" :alt="film.titre" />
        </figure>
        <div class="film-info">
          <h2>{{ film.titre }}</h2>
          <p>Genre: {{film.genre}}</p>
          <p>Annee: {{film.annee}}</p>
          <p>Durée : {{film.duree}}</p>
          <p>Réalisateur : {{film.realisateur}}</p>
        </div>
      </div>
      <div>
        <h3>Information</h3>
        <p>{{film.synopsis}}</p>
      </div>
      <div class="container">
        <Bouton nom="Editer" @action="editer" class="btn-edition"/>
        <Bouton nom="Supprimer" @action="supprimer(film.id)" class="btn-supression"/>
      </div>
    </article>

    <p v-else>
      Film introuvable.
    </p>

    <div class="container">
      <p class="retour-acceuil">
        <RouterLink :to="{ name: 'accueil' }">
          Retour à l'accueil
        </RouterLink>
      </p>
      <p class="retour-catalogue">
        <RouterLink :to="{ name: 'catalogue' }">
          Retour au catalogue
        </RouterLink>
      </p>
    </div>


  </section>
</template>
<style scoped>
section{
  width: 66.5rem; /*1064px;*/
  margin: 0 auto;
}
img{
  width: var(--img-width);
  height: var(--img-height);
}

.container {
  display: flex;
  justify-content: space-between;
  margin-block: 1rem;
}

.retour-acceuil a,
.retour-catalogue a {
  position: relative;
  text-decoration: none;
}

.retour-acceuil a::after,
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

.retour-acceuil a:hover::after,
.retour-catalogue a:hover::after {
  width: 100%;
}

.btn-supression,
.btn-edition {
  border-radius: 0.5rem;
  padding: 10px 20px;
  font-weight: bold;
  font-size: 1.2rem;
  cursor: pointer;
}
.btn-supression {
  background-color: rgba(255 69 0 / 100%);
}
.btn-supression:hover {
  background-color: rgba(255 69 0 / 85%);
}
.btn-edition {
  background-color: rgba(100 149 237 / 100%);
}
.btn-edition:hover {
  background-color: rgba(100 149 237 / 85%);
}
</style>