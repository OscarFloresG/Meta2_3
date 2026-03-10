<template>
  <v-dialog v-model="dialog" max-width="800px" persistent>
    <v-card v-if="movie" class="pa-4">
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h5">{{ movie.Title }}</span>
        <v-btn icon="mdi-close" variant="text" @click="close"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text>
        <v-row>
          <v-col cols="12" md="5">
            <v-img :src="movie.Poster"></v-img>
          </v-col>
          
          <v-col cols="12" md="7">
            <v-list density="compact">
              <v-list-item prepend-icon="mdi-calendar"> <b> Año: </b> {{ movie.Year }} </v-list-item>
              <v-list-item prepend-icon="mdi-clock-outline"> <b> Duración: </b> {{ movie.Runtime }} </v-list-item>
              <v-list-item prepend-icon="mdi-star" color="amber"> <b> Calificación: </b> {{ movie.imdbRating }}/10 </v-list-item>
              <v-list-item prepend-icon="mdi-movie-outline"> <b> Género: </b> {{ movie.Genre }} </v-list-item>
              <v-list-item prepend-icon="mdi-account-tie"> <b> Director: </b> {{ movie.Director }} </v-list-item>
              <v-list-item prepend-icon="mdi-account-group"> <b> Actores: </b> {{ movie.Actors }} </v-list-item>
            </v-list>
            
            <div class="mt-4">
              <h3 class="text-subtitle-1 font-weight-bold"> Sinopsis: </h3>
              <p class="text-body-2">{{ movie.Plot }}</p>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  movie: { type: Object, default: null }
})

const emit = defineEmits(['close-details'])

const dialog = ref(true)

const close = () => {
  emit('close-details')
}
</script>