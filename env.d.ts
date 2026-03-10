/// <reference types="vite/client" />
/// <reference types="unplugin-vue-router/client" />
/// <reference types="vite-plugin-vue-layouts-next/client" />

// ESTE CODIGO ES PARA QUE VUE RECONOZCA LOS ARCHIVOS .vue COMO COMPONENTES DE VUE (ME LO DIO LA IA)
declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}