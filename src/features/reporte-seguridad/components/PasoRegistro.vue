<!-- Paso 1: formulario + catálogo de clasificaciones. -->
<script setup>
import { computed, ref } from 'vue'
import { useReporte } from '../composables/useReporteSeguridad'
import FormularioRegistro from './registro/FormularioRegistro.vue'
import CatalogoClasificaciones from './registro/CatalogoClasificaciones.vue'
import DialogoOpciones from './registro/DialogoOpciones.vue'
import PiePaso from './PiePaso.vue'

const { catalogo, limpiar, siguiente } = useReporte()

const activaId = ref('')
const activa = computed(() => catalogo.value.find(c => c.id === activaId.value))
</script>

<template>
  <div class="cols">
    <FormularioRegistro />
    <CatalogoClasificaciones :activa-id="activaId" @abrir="activaId = $event" />

    <hr class="divisor-formularios">
    <PiePaso>
      <div class="acciones acciones-paso-registro">
        <button type="button" class="btn sec" @click="limpiar">🗑 Limpiar formulario</button>
        <button type="button" class="btn pri" @click="siguiente">Continuar reporte&nbsp; →</button>
      </div>
    </PiePaso>

    <DialogoOpciones :categoria="activa" @cerrar="activaId = ''" />
  </div>
</template>

<style scoped src="./PasoRegistro.css"></style>
