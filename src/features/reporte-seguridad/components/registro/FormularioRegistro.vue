<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'
import BloqueNotificacion from './BloqueNotificacion.vue'
import BloqueClasificacion from './BloqueClasificacion.vue'
import BloquePaciente from './BloquePaciente.vue'
import BloqueSuceso from './BloqueSuceso.vue'
</script>

<template>
  <section class="panel panel-paso formulario-registro">
    <h2 class="encabezado-modulo">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M7 3.5h7l4 4V20H7zM14 3.5V8h4M10 12h5m-5 3.5h5" />
      </svg>
      REGISTRAR NUEVO REPORTE
    </h2>

    <div class="contenido-registro">
      <BloqueNotificacion />
      <BloqueClasificacion />
      <BloquePaciente />
      <BloqueSuceso />
    </div>
  </section>
</template>
