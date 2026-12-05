<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { servicios } from '../data/opciones'
import { consultarReportesPublicos, obtenerReportePublico } from '../services/consultarReportesSeguridad'
import { normalizarFechaNotificacion } from '../services/normalizarFechaNotificacion'
import { generarReportePdf } from '../services/pdf/generarReportePdf'

const tipos = ['Incidente', 'Evento Adverso']
const filtrosVacios = () => ({
  codigo: '',
  servicio: '',
  tipo: '',
  desde: '',
  hasta: '',
})

const filtros = ref(filtrosVacios())
const reportes = ref([])
const cargando = ref(false)
const errorCarga = ref('')
const errorAccion = ref('')
const accionEnProceso = ref('')
const pagina = ref(1)
const resultadosPorPagina = 5

watch(filtros, () => { pagina.value = 1 }, { deep: true })

const reportesFiltrados = computed(() => reportes.value.filter(reporte => {
  const criterios = filtros.value
  return reporte.codigoUsuario.toLocaleLowerCase().includes(criterios.codigo.trim().toLocaleLowerCase())
    && (!criterios.servicio || reporte.servicio === criterios.servicio)
    && (!criterios.tipo || reporte.tipo === criterios.tipo)
    && (!criterios.desde || reporte.fechaBusqueda >= criterios.desde)
    && (!criterios.hasta || reporte.fechaBusqueda <= criterios.hasta)
}))

const totalPaginas = computed(() => Math.max(1, Math.ceil(reportesFiltrados.value.length / resultadosPorPagina)))
const reportesVisibles = computed(() => {
  const inicio = (pagina.value - 1) * resultadosPorPagina
  return reportesFiltrados.value.slice(inicio, inicio + resultadosPorPagina)
})
const rangoInicio = computed(() => reportesFiltrados.value.length ? (pagina.value - 1) * resultadosPorPagina + 1 : 0)
const rangoFin = computed(() => Math.min(pagina.value * resultadosPorPagina, reportesFiltrados.value.length))

async function cargarReportes() {
  cargando.value = true
  errorCarga.value = ''
  try {
    const registros = await consultarReportesPublicos()
    reportes.value = registros.map(registro => {
      const codigoUsuario = String(registro.codigoUsuario || '')
      if (!/^(EA|ISP)-\d{4}-\d{4,}$/.test(codigoUsuario)) {
        throw new Error('El despliegue de Apps Script no contiene códigos de seguimiento. Actualízalo y vuelve a cargar la consulta.')
      }
      const fechaBusqueda = normalizarFechaNotificacion(String(registro.fechaNotificacion))
      return {
        codigoUsuario,
        fecha: String(registro.fechaNotificacion),
        fechaBusqueda: fechaBusqueda.slice(0, 10),
        servicio: String(registro.servicio || ''),
        tipo: String(registro.tipo || ''),
      }
    }).sort((a, b) => b.fecha.localeCompare(a.fecha))
  } catch (error) {
    console.error('No se pudieron cargar los reportes públicos:', error)
    errorCarga.value = error instanceof Error ? error.message : 'Error de conexión.'
  } finally {
    cargando.value = false
  }
}

function limpiarFiltros() {
  filtros.value = filtrosVacios()
  pagina.value = 1
}

function cambiarPagina(nuevaPagina) {
  pagina.value = Math.min(Math.max(1, nuevaPagina), totalPaginas.value)
}

async function verReporte(reporte) {
  if (accionEnProceso.value) return

  const nuevaPestana = window.open('', '_blank')
  accionEnProceso.value = reporte.codigoUsuario
  errorAccion.value = ''
  try {
    const reporteCompleto = await obtenerReportePublico(reporte.codigoUsuario)
    const documento = generarReportePdf(reporteCompleto)
    const urlPdf = documento.output('bloburl')
    if (nuevaPestana) {
      nuevaPestana.location.href = urlPdf
    } else {
      window.open(urlPdf, '_blank', 'noopener')
    }
  } catch (error) {
    nuevaPestana?.close()
    console.error(`No se pudo abrir el reporte ${reporte.codigoUsuario}:`, error)
    errorAccion.value = error instanceof Error ? error.message : 'No se pudo abrir el reporte.'
  } finally {
    accionEnProceso.value = ''
  }
}

onMounted(cargarReportes)
</script>

<template>
  <main class="consulta-reportes">
    <section class="panel-consulta" aria-labelledby="titulo-filtros">
      <div class="encabezado-panel-consulta">
        <h3 id="titulo-filtros">Filtros de búsqueda</h3>
        <button class="boton-limpiar" type="button" @click="limpiarFiltros">Limpiar filtros</button>
      </div>

      <div class="campos-filtros">
        <label>
          <span>Fecha de notificación (desde)</span>
          <input v-model="filtros.desde" type="date">
        </label>
        <label>
          <span>Fecha de notificación (hasta)</span>
          <input v-model="filtros.hasta" type="date">
        </label>
        <label>
          <span>Código de reporte</span>
          <input v-model="filtros.codigo" type="search" placeholder="EA-2026-0184 o ISP-2026-0184">
        </label>
        <label>
          <span>Servicio</span>
          <select v-model="filtros.servicio">
            <option value="">Todos los servicios</option>
            <option v-for="servicio in servicios" :key="servicio" :value="servicio">{{ servicio }}</option>
          </select>
        </label>
        <label>
          <span>Tipo de suceso</span>
          <select v-model="filtros.tipo">
            <option value="">Todos</option>
            <option v-for="tipo in tipos" :key="tipo" :value="tipo">{{ tipo }}</option>
          </select>
        </label>
      </div>
    </section>

    <section class="panel-consulta" aria-labelledby="titulo-resultados">
      <div class="encabezado-panel-consulta">
        <h3 id="titulo-resultados">Resultados de la búsqueda</h3>
        <span class="total-resultados">Total de resultados: <strong>{{ reportesFiltrados.length }}</strong></span>
      </div>

      <div class="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th scope="col">Código de seguimiento</th>
              <th scope="col">Fecha de notificación</th>
              <th scope="col">Servicio</th>
              <th scope="col">Tipo de suceso</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="reporte in reportesVisibles" :key="reporte.codigoUsuario">
              <td>{{ reporte.codigoUsuario }}</td>
              <td>{{ reporte.fecha }}</td>
              <td>{{ reporte.servicio }}</td>
              <td>{{ reporte.tipo }}</td>
              <td>
                <button
                  type="button"
                  class="accion-ver"
                  :aria-label="`Ver reporte ${reporte.codigoUsuario} en PDF`"
                  :disabled="Boolean(accionEnProceso)"
                  @click="verReporte(reporte)"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
                    <circle cx="12" cy="12" r="2.7" />
                  </svg>
                  <span>{{ accionEnProceso === reporte.codigoUsuario ? 'Abriendo...' : 'Ver' }}</span>
                </button>
              </td>
            </tr>
            <tr v-if="cargando">
              <td class="sin-resultados" colspan="5">Cargando reportes...</td>
            </tr>
            <tr v-else-if="errorCarga">
              <td class="sin-resultados" colspan="5">No se pudieron cargar los reportes: {{ errorCarga }}</td>
            </tr>
            <tr v-else-if="errorAccion">
              <td class="sin-resultados" colspan="5">{{ errorAccion }}</td>
            </tr>
            <tr v-else-if="reportesVisibles.length === 0">
              <td class="sin-resultados" colspan="5">No se encontraron reportes con los filtros seleccionados.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pie-resultados">
        <span>Mostrando {{ rangoInicio }} a {{ rangoFin }} de {{ reportesFiltrados.length }} resultados</span>
        <nav class="paginacion-reportes" aria-label="Paginación de resultados">
          <button type="button" aria-label="Primera página" :disabled="pagina === 1" @click="cambiarPagina(1)">«</button>
          <button type="button" aria-label="Página anterior" :disabled="pagina === 1" @click="cambiarPagina(pagina - 1)">‹</button>
          <button
            v-for="numero in totalPaginas"
            :key="numero"
            type="button"
            :aria-label="`Página ${numero}`"
            :aria-current="pagina === numero ? 'page' : undefined"
            :class="{ actual: pagina === numero }"
            @click="cambiarPagina(numero)"
          >{{ numero }}</button>
          <button type="button" aria-label="Página siguiente" :disabled="pagina === totalPaginas" @click="cambiarPagina(pagina + 1)">›</button>
          <button type="button" aria-label="Última página" :disabled="pagina === totalPaginas" @click="cambiarPagina(totalPaginas)">»</button>
        </nav>
      </div>
    </section>
  </main>
</template>

<style scoped src="./ConsultaReportes.css"></style>
