<template>
  <v-container>
    <v-row>
      <v-col 
        v-for="movie in movies" 
        :key="movie.imdbID" 
        cols="12" sm="6" md="4"
      >
        <v-card class="mx-auto">
          <v-img
            :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=Sin+Image'"
            height="300px"
            cover
          ></v-img>

          <v-card-item>
            <v-card-title class="text-subtitle-1">{{ movie.Title }}</v-card-title>
            <v-card-subtitle>{{ movie.Year }} -- {{ movie.Type }}</v-card-subtitle>
          </v-card-item>

          <v-card-actions>
            <v-btn
              color="primary"
              variant="text"
              @click="$emit('select-movie', movie.imdbID)"
            >
              VER DETALLES
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>

defineProps({
  movies: { type: Array, required: true }
})

defineEmits(['select-movie'])

</script>