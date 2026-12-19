<script setup>
import { RouterLink } from 'vue-router';

defineProps({
  film: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['supprimer']);
</script>

<template>
  <li>
    <article>
      <!-- titre du film englobé dans un lien hypertexte, qui pointe vers la vue
      affichant les détails d'un film et passe l’identifiant du film en paramètre -->
      <RouterLink :to="{ name: 'film-detail', params: { id: film.id } }">
        {{ film.titre }}
      </RouterLink>&nbsp;
    </article>
  </li>
</template>