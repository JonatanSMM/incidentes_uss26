<!-- Modal con las opciones de la categoría activa. Se muestra cuando `categoria` tiene valor. -->
<script setup>
import { ref, watch, nextTick } from 'vue'
import { useReporte } from '../../composables/useReporteSeguridad'

const props = defineProps({
  categoria: { type: Object, default: null },
})
const emit = defineEmits(['cerrar'])

const { seleccion } = useReporte()
const dialogo = ref(null)

watch(() => props.categoria?.id, async id => {
  await nextTick()
  if (id && dialogo.value && !dialogo.value.open) {
    dialogo.value.showModal()
  } else if (!id && dialogo.value?.open) {
    dialogo.value.close()
  }
})
</script>

<template>
  <dialog v-if="categoria" ref="dialogo" class="opciones-dialog" aria-labelledby="titulo-opciones"
    @close="emit('cerrar')" @click.self="dialogo.close()">
    <div class="dialog-cab">
      <h2 id="titulo-opciones">Opciones de la categoría seleccionada</h2>
      <button type="button" class="btn sec cerrar" autofocus @click="dialogo.close()">Cerrar</button>
    </div>
    <div class="categoria-activa">
      <div><b>{{ categoria.titulo }}</b><small>Seleccione una o más opciones que correspondan al suceso.</small></div>
      <span class="num">{{ categoria.opciones.length }}</span>
    </div>
    <ul class="opciones">
      <li v-for="o in categoria.opciones" :key="o.codigo">
        <label class="check">
          <input type="checkbox" :value="o" v-model="seleccion[categoria.id]">
          <span class="opcion-etiqueta">
            <b>{{ o.codigo }}</b>
            <span>{{ o.descripcion }}</span>
          </span>
        </label>
      </li>
    </ul>
  </dialog>
</template>

<style scoped src="./DialogoOpciones.css"></style>
