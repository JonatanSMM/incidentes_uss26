// Estado y acciones del reporte. El componente raíz lo crea con provideReporte()
// y cualquier componente hijo lo obtiene con useReporte(), sin pasar props por cada nivel.
import { reactive, ref, computed, provide, inject, onMounted } from 'vue'
import { formularioInicial, detalleInicial, seleccionInicial } from '../data/formulario'
import { validarRegistro, validarDetalle, MENSAJES } from '../services/validacion'
import { construirReporte } from '../services/construirReporte'
import { generarReportePdf, nombreArchivoPdf } from '../services/pdf/generarReportePdf'
import { guardarReporteSeguridad } from '../services/guardarReporteSeguridad'
import {
  obtenerCatalogoClasificaciones,
  obtenerCatalogoPredeterminado,
} from '../services/catalogoClasificaciones'

const REPORTE_KEY = Symbol('reporte-seguridad')

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const DURACION_ETAPA_ENVIO = 900

export function provideReporte(emit) {
  const form = reactive(formularioInicial())
  const detalle = reactive(detalleInicial())
  const errores = reactive({})
  const catalogo = ref(obtenerCatalogoPredeterminado())
  const seleccion = reactive(seleccionInicial(catalogo.value))
  const catalogoCargando = ref(true)
  const catalogoError = ref('')
  const paso = ref(1)
  const enviando = ref(false)
  const faseEnvio = ref('registrando')
  const estadoEnvio = ref({ tipo: '', mensaje: '' })
  const reporteGuardado = ref(null)
  const errorDescargaPdf = ref('')
  let documentoPdfPendiente = null

  const categoriasSeleccionadas = computed(() => catalogo.value.filter(c => seleccion[c.id]?.length))
  const totalSeleccionadas = computed(() => Object.values(seleccion).reduce((n, a) => n + a.length, 0))

  function aplicarCatalogoCompleto(nuevoCatalogo) {
    const catalogoActivo = nuevoCatalogo
      .filter(categoria => categoria.activa)
      .map(categoria => ({
        ...categoria,
        opciones: categoria.opciones.filter(opcion => opcion.activa),
      }))
      .filter(categoria => categoria.opciones.length)
    const nuevasSelecciones = {}

    catalogoActivo.forEach(categoria => {
      const opcionesDisponibles = new Map(categoria.opciones.map(opcion => [opcion.codigo, opcion]))
      nuevasSelecciones[categoria.id] = (seleccion[categoria.id] || [])
        .map(opcion => opcionesDisponibles.get(opcion.codigo))
        .filter(Boolean)
    })

    Object.keys(seleccion).forEach(id => { delete seleccion[id] })
    Object.assign(seleccion, nuevasSelecciones)
    catalogo.value = catalogoActivo
  }

  async function cargarCatalogo() {
    catalogoCargando.value = true
    catalogoError.value = ''
    try {
      const resultado = await obtenerCatalogoClasificaciones()
      const catalogoCompleto = resultado.catalogo?.length
        ? resultado.catalogo
        : obtenerCatalogoPredeterminado()
      aplicarCatalogoCompleto(catalogoCompleto)
    } catch (error) {
      catalogoError.value = error instanceof Error
        ? error.message
        : 'No se pudo cargar el catálogo actualizado.'
      const catalogoPredeterminado = obtenerCatalogoPredeterminado()
      aplicarCatalogoCompleto(catalogoPredeterminado)
      console.error('No se pudo cargar el catálogo de clasificaciones:', error)
    } finally {
      catalogoCargando.value = false
    }
  }

  function reemplazarErrores(nuevos = {}) {
    Object.keys(errores).forEach(k => delete errores[k])
    Object.assign(errores, nuevos)
  }

  function siguiente() {
    reemplazarErrores(validarRegistro(form, totalSeleccionadas.value))
    if (Object.keys(errores).length) return
    paso.value = 2
  }

  function volverAlRegistro() {
    paso.value = 1
  }

  function quitarOpcion(categoriaId, opcion) {
    seleccion[categoriaId] = seleccion[categoriaId].filter(item => item !== opcion)
  }

  async function enviarReporte() {
    if (enviando.value) return

    const problemas = validarDetalle(detalle, totalSeleccionadas.value)
    if (Object.keys(problemas).length) {
      Object.assign(errores, problemas)
      return
    }
    delete errores.detalleDescripcion
    delete errores.pdf
    estadoEnvio.value = { tipo: '', mensaje: '' }
    reporteGuardado.value = null
    errorDescargaPdf.value = ''
    documentoPdfPendiente = null

    const reporte = construirReporte({ form, detalle, categoriasSeleccionadas: categoriasSeleccionadas.value, seleccion })
    try {
      generarReportePdf(reporte)
    } catch (error) {
      console.error('No se pudo generar el PDF del reporte:', error)
      errores.pdf = MENSAJES.pdf
      return
    }

    enviando.value = true
    faseEnvio.value = 'registrando'
    estadoEnvio.value = { tipo: 'procesando', mensaje: 'Enviando el reporte...' }
    try {
      const resultado = await guardarReporteSeguridad(reporte, {
        alRecibirRespuesta: async () => {
          faseEnvio.value = 'registro-completo'
          await esperar(DURACION_ETAPA_ENVIO)
          faseEnvio.value = 'verificando'
          await esperar(DURACION_ETAPA_ENVIO)
        },
      })
      if (!/^(EA|ISP)-\d{4}-\d{4,}$/.test(String(resultado.codigoUsuario || ''))) {
        throw new Error('El servidor no devolvió un código público válido. Actualiza el despliegue de Apps Script.')
      }

      const reporteConCodigoUsuario = { ...reporte, codigoUsuario: resultado.codigoUsuario }
      estadoEnvio.value = {
        tipo: 'exito',
        mensaje: resultado.message || 'El reporte se guardó correctamente en la hoja de cálculo.',
      }
      reporteGuardado.value = reporteConCodigoUsuario
      try {
        documentoPdfPendiente = generarReportePdf(reporteConCodigoUsuario)
      } catch (error) {
        console.error('El reporte se guardó, pero no se pudo preparar el PDF:', error)
        errorDescargaPdf.value = MENSAJES.pdf
      }
      faseEnvio.value = 'completado'
      await esperar(900)
    } catch (error) {
      console.error('No se pudo guardar el reporte en la hoja de cálculo:', error)
      estadoEnvio.value = {
        tipo: 'error',
        mensaje: `No se pudo enviar el reporte: ${error instanceof Error ? error.message : 'Error de conexión.'}`,
      }
      return
    } finally {
      enviando.value = false
    }

    emit('siguiente', reporteGuardado.value)
  }

  function descargarPdf() {
    if (!documentoPdfPendiente || !reporteGuardado.value) {
      errorDescargaPdf.value = MENSAJES.pdf
      return
    }

    errorDescargaPdf.value = ''
    try {
      documentoPdfPendiente.save(nombreArchivoPdf(new Date(), reporteGuardado.value.codigoUsuario))
    } catch (error) {
      console.error('No se pudo descargar el PDF del reporte:', error)
      errorDescargaPdf.value = MENSAJES.pdf
    }
  }

  function iniciarNuevoReporte() {
    limpiar()
    paso.value = 1
    enviando.value = false
    faseEnvio.value = 'registrando'
    estadoEnvio.value = { tipo: '', mensaje: '' }
    reporteGuardado.value = null
    errorDescargaPdf.value = ''
    documentoPdfPendiente = null
  }

  function limpiar() {
    Object.assign(form, formularioInicial())
    Object.assign(detalle, detalleInicial())
    reemplazarErrores()
    catalogo.value.forEach(c => { seleccion[c.id] = [] })
  }

  const store = {
    form, detalle, errores, seleccion, paso,
    enviando, faseEnvio, estadoEnvio, reporteGuardado, errorDescargaPdf,
    catalogo, catalogoCargando, catalogoError,
    categoriasSeleccionadas, totalSeleccionadas,
    cargarCatalogo,
    siguiente, volverAlRegistro, quitarOpcion, enviarReporte, descargarPdf, iniciarNuevoReporte, limpiar,
  }
  provide(REPORTE_KEY, store)
  onMounted(cargarCatalogo)
  return store
}

export function useReporte() {
  const store = inject(REPORTE_KEY, null)
  if (!store) throw new Error('useReporte() solo puede usarse dentro de <ReporteSeguridadPaciente>.')
  return store
}
