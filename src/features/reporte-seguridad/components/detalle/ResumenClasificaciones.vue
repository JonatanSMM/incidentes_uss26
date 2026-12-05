<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'

const { seleccion, categoriasSeleccionadas, totalSeleccionadas, errores, quitarOpcion } = useReporte()

function textoOpcion(opcion) {
  return typeof opcion === 'string' ? opcion : `${opcion.codigo} ${opcion.descripcion}`
}
</script>

<template>
  <section class="panel panel-paso resumen-panel">
    <h2 class="encabezado-modulo">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 5h16M4 12h16M4 19h16M7 3v4m5 3v4m5 3v4" />
      </svg>
      CLASIFICACIONES SELECCIONADAS
      <span class="num">{{ totalSeleccionadas }}</span>
    </h2>

    <p v-if="errores.catalogo" class="error-bloque">{{ errores.catalogo }}</p>
    <div class="contenido-registro resumen-contenido">
      <div class="resumen-categorias">
        <article v-for="categoria in categoriasSeleccionadas" :key="categoria.id" class="resumen-categoria">
          <header class="resumen-categoria-cab">
            <div>
              <h3>{{ categoria.titulo }}</h3>
              <p>{{ seleccion[categoria.id].length }} opción(es) seleccionada(s)</p>
            </div>
          </header>
          <ul class="resumen-opciones">
            <li v-for="opcion in seleccion[categoria.id]" :key="typeof opcion === 'string' ? opcion : opcion.codigo">
              <span>
                <b aria-hidden="true">✓</b>
                <span class="resumen-opcion-texto">
                  <code v-if="typeof opcion !== 'string'">{{ opcion.codigo }}</code>
                  <span>{{ typeof opcion === 'string' ? opcion : opcion.descripcion }}</span>
                </span>
              </span>
              <button type="button" :aria-label="`Quitar ${textoOpcion(opcion)}`" @click="quitarOpcion(categoria.id, opcion)">×</button>
            </li>
          </ul>
        </article>
        <p v-if="!categoriasSeleccionadas.length" class="vacio">No hay clasificaciones seleccionadas.</p>
      </div>
    </div>
    <div class="info info-resumen">Puedes revisar o modificar las opciones seleccionadas en el catálogo.</div>
  </section>
</template>

<style scoped src="./ResumenClasificaciones.css"></style>
