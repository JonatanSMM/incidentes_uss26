<!-- Paso 2: detalle del suceso + resumen de clasificaciones elegidas. -->
<script setup>
import { useReporte } from '../composables/useReporteSeguridad'
import FormularioDetalle from './detalle/FormularioDetalle.vue'
import ResumenClasificaciones from './detalle/ResumenClasificaciones.vue'
import PiePaso from './PiePaso.vue'

const { volverAlRegistro, enviarReporte, enviando } = useReporte()
</script>



<template>
  <div class="cols">
    <FormularioDetalle />
    <ResumenClasificaciones />
    <PiePaso>
      <div class="acciones">
        <button type="button" class="btn sec" :disabled="enviando" @click="volverAlRegistro">← Volver al registro</button>
        <button type="button" class="btn pri" :disabled="enviando" @click="enviarReporte">
          {{ enviando ? 'Guardando reporte...' : 'Guardar reporte →' }}
        </button>
      </div>
    </PiePaso>
  </div>
</template>
