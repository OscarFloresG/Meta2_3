<template>
  <v-app>
    <v-app-bar color="dark" elevation="1">
      <v-app-bar-title class="font-weight-bold">
         Práctica 2_3
      </v-app-bar-title>
      
      <v-spacer></v-spacer>

      <v-btn prepend-icon="mdi-magnify" to="/">Buscador</v-btn>
      <v-btn prepend-icon="mdi-information-outline" to="/about">Acerca de</v-btn>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>