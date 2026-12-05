<script setup>
import { computed, ref } from 'vue'
import { useReporte } from '../../composables/useReporteSeguridad'

defineProps({
  activaId: { type: String, default: '' },
})
defineEmits(['abrir'])

const { catalogo, catalogoCargando, catalogoError, seleccion, errores } = useReporte()
const busqueda = ref('')
const vista = ref('tarjetas')
const copiadoId = ref('')
const errorCopiar = ref('')

const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const filtradas = computed(() => {
  const q = normalizar(busqueda.value.trim())
  return q
    ? catalogo.value.filter(c => normalizar([
      c.titulo,
      c.desc,
      ...c.opciones.flatMap(opcion => [opcion.codigo, opcion.descripcion]),
    ].join(' ')).includes(q))
    : catalogo.value
})

function codigoCategoria(categoria) {
  return categoria.opciones[0]?.codigo?.split('.')[0] || categoria.id.toLocaleUpperCase()
}

function tituloVisible(categoria) {
  const titulo = categoria.titulo.toLocaleLowerCase().replace(/\biaas\b/g, 'IAAS')
  return titulo.charAt(0).toLocaleUpperCase() + titulo.slice(1)
}

function rangoOpciones(categoria) {
  const primera = categoria.opciones[0]?.codigo
  const ultima = categoria.opciones[categoria.opciones.length - 1]?.codigo
  return primera && ultima ? `${primera} - ${ultima}` : 'Sin códigos de opción'
}

function conteoOpciones(categoria) {
  const seleccionadas = seleccion[categoria.id].length
  return seleccionadas
    ? `${seleccionadas}/${categoria.opciones.length} opciones`
    : `${categoria.opciones.length} opciones`
}

function conteoOpcionesTabla(categoria) {
  const seleccionadas = seleccion[categoria.id].length
  return seleccionadas
    ? `${seleccionadas}/${categoria.opciones.length}`
    : `${categoria.opciones.length}`
}

async function copiarCodigo(categoria) {
  const codigo = codigoCategoria(categoria)
  errorCopiar.value = ''
  copiadoId.value = ''

  if (!navigator.clipboard?.writeText) {
    errorCopiar.value = 'La copia al portapapeles no está disponible en este navegador.'
    return
  }

  try {
    await navigator.clipboard.writeText(codigo)
    copiadoId.value = categoria.id
  } catch (error) {
    console.error(`No se pudo copiar el código ${codigo}:`, error)
    errorCopiar.value = `No se pudo copiar el código ${codigo}.`
  }
}
</script>

<template>
  <section class="panel panel-paso catalogo-panel">
    <div class="cab">
      <h2 class="encabezado-modulo">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01" />
        </svg>
        CATÁLOGO DE CLASIFICACIONES
      </h2>
      <div class="cab-controles">
        <input
          v-model="busqueda"
          class="buscar"
          type="search"
          placeholder="Buscar categoría u opción..."
          aria-label="Buscar categoría u opción"
        >
        <div class="vista-selector" role="group" aria-label="Vista del catálogo">
          <button
            type="button"
            :class="{ activa: vista === 'tarjetas' }"
            :aria-pressed="vista === 'tarjetas'"
            @click="vista = 'tarjetas'"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Tarjetas</span>
          </button>
          <button
            type="button"
            :class="{ activa: vista === 'tabla' }"
            :aria-pressed="vista === 'tabla'"
            @click="vista = 'tabla'"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M9 6h12M9 12h12M9 18h12" />
              <circle cx="4" cy="6" r="1" />
              <circle cx="4" cy="12" r="1" />
              <circle cx="4" cy="18" r="1" />
            </svg>
            <span>Tabla</span>
          </button>
        </div>
      </div>
    </div>
    <p v-if="errores.catalogo" class="error-bloque">{{ errores.catalogo }}</p>
    <p v-if="catalogoCargando" class="catalogo-aviso" role="status">Cargando catálogo actualizado...</p>
    <p v-else-if="catalogoError" class="catalogo-aviso" role="status">
      No se pudo cargar el catálogo compartido. Se muestra el catálogo disponible en esta versión.
      {{ catalogoError }}
    </p>
    <p v-if="errorCopiar" class="error-copiar" role="alert">{{ errorCopiar }}</p>
    <div v-if="vista === 'tarjetas'" class="grid">
      <article v-for="c in filtradas" :key="c.id" :class="['cat', { on: c.id === activaId }]">
        <div class="cat-meta">
          <button
            type="button"
            class="cat-codigo"
            :aria-label="copiadoId === c.id ? `Código ${codigoCategoria(c)} copiado` : `Copiar código ${codigoCategoria(c)}`"
            :title="copiadoId === c.id ? 'Código copiado' : 'Copiar código'"
            @click.stop="copiarCodigo(c)"
          >
            <code>{{ codigoCategoria(c) }}</code>
            <svg v-if="copiadoId === c.id" aria-hidden="true" viewBox="0 0 24 24">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <svg v-else aria-hidden="true" viewBox="0 0 24 24">
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
            </svg>
          </button>
          <span class="cat-conteo">{{ conteoOpciones(c) }}</span>
        </div>
        <h3>{{ tituloVisible(c) }}</h3>
        <p class="cat-descripcion">{{ c.desc }}</p>
        <footer class="cat-pie">
          <span class="cat-rango">{{ rangoOpciones(c) }}</span>
          <button type="button" class="cat-seleccionar" @click="$emit('abrir', c.id)">
            <span>Seleccionar opciones</span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </footer>
      </article>
      <p v-if="!filtradas.length" class="vacio">No se encontraron categorías.</p>
    </div>
    <div v-else class="tabla-scroll" role="region" aria-label="Clasificaciones disponibles" tabindex="0">
      <table class="tabla-catalogo" aria-label="Catálogo de clasificaciones">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Categoría y descripción</th>
            <th scope="col">Opciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtradas" :key="c.id" :class="{ activa: c.id === activaId }">
            <td>
              <button
                type="button"
                class="cat-codigo"
                :aria-label="copiadoId === c.id ? `Código ${codigoCategoria(c)} copiado` : `Copiar código ${codigoCategoria(c)}`"
                :title="copiadoId === c.id ? 'Código copiado' : 'Copiar código'"
                @click.stop="copiarCodigo(c)"
              >
                <code>{{ codigoCategoria(c) }}</code>
                <svg v-if="copiadoId === c.id" aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                  <rect x="8" y="8" width="12" height="12" rx="2" />
                  <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
                </svg>
              </button>
            </td>
            <td>
              <div class="tabla-clasificacion">
                <strong>{{ tituloVisible(c) }}</strong>
                <span>{{ c.desc }}</span>
              </div>
            </td>
            <td>
              <button
                type="button"
                class="tabla-opciones"
                :aria-label="`Seleccionar opciones de ${tituloVisible(c)}`"
                @click="$emit('abrir', c.id)"
              >
                <span>{{ conteoOpcionesTabla(c) }}</span>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </td>
          </tr>
          <tr v-if="!filtradas.length">
            <td colspan="3" class="tabla-vacia">No se encontraron categorías.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped src="./CatalogoClasificaciones.css"></style>
