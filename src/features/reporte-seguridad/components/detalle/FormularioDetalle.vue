<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'
import CampoDetalle from './CampoDetalle.vue'

const { detalle, errores, estadoEnvio } = useReporte()
</script>

<template>
  <section class="panel panel-paso detalle-panel">
    <header class="encabezado-detalle">
      <h2 class="encabezado-modulo">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M7 3.5h7l4 4V20H7zM14 3.5V8h4M10 12h5m-5 3.5h5" />
        </svg>
        DETALLE DEL SUCESO NOTIFICADO
      </h2>
     
    </header>

    <div class="contenido-registro">
      <CampoDetalle v-model="detalle.descripcion" etiqueta="Descripción del incidente o evento adverso" requerido
        :rows="5" :maxlength="2000" :error="errores.detalleDescripcion"
        dictado
        placeholder="Describa qué sucedió, cómo ocurrió y cómo fue detectado..." />
      <CampoDetalle v-model="detalle.consecuencias" etiqueta="Consecuencias para el paciente" :maxlength="1000"
        dictado
        placeholder="Describa el daño o las consecuencias identificadas, si corresponde..." />
      <CampoDetalle v-model="detalle.medidas" etiqueta="Medidas inmediatas adoptadas" :maxlength="1000"
        dictado
        placeholder="Detalle las intervenciones ejecutadas de urgencia para contrarrestar el evento." />

      <small v-if="errores.pdf" role="alert">{{ errores.pdf }}</small>
      <p v-if="estadoEnvio.mensaje" class="estado-envio" :class="estadoEnvio.tipo" role="status" aria-live="polite">
        {{ estadoEnvio.mensaje }}
      </p>
    </div>
  </section>
</template>

<style scoped src="./FormularioDetalle.css"></style>
