// Reglas de validación. Funciones puras: reciben datos y devuelven un objeto { campo: mensaje }.
import { CLASIFICACION } from '../data/opciones'

export const MENSAJES = {
  obligatorio: 'Campo obligatorio',
  gravedad: 'Seleccione la gravedad',
  catalogo: 'Seleccione al menos una opción del catálogo',
  descripcion: 'Describa el incidente o evento adverso',
  pdf: 'No se pudo generar el PDF. Intente nuevamente.',
}

const CAMPOS_OBLIGATORIOS = ['fechaNotificacion', 'servicio', 'personal', 'clasificacion', 'fechaSuceso', 'turno']
const CAMPOS_PACIENTE_OBLIGATORIOS = ['nombres', 'numeroHistoriaClinica', 'grupoEtario', 'sexo', 'diagnostico']

export function validarRegistro(form, totalSeleccionadas) {
  const errores = {}
  CAMPOS_OBLIGATORIOS.forEach(k => { if (!String(form[k]).trim()) errores[k] = MENSAJES.obligatorio })
  if (form.clasificacion === CLASIFICACION.EVENTO_ADVERSO) {
    CAMPOS_PACIENTE_OBLIGATORIOS.forEach(k => { if (!String(form[k]).trim()) errores[k] = MENSAJES.obligatorio })
  }
  if (form.servicio === 'Otro' && !String(form.servicioOtro || '').trim()) {
    errores.servicioOtro = 'Escriba el nombre del servicio'
  }
  if (form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && !form.gravedad) errores.gravedad = MENSAJES.gravedad
  if (!totalSeleccionadas) errores.catalogo = MENSAJES.catalogo
  return errores
}

export function validarDetalle(detalle, totalSeleccionadas) {
  if (!totalSeleccionadas) return { catalogo: MENSAJES.catalogo }
  if (!detalle.descripcion.trim()) return { detalleDescripcion: MENSAJES.descripcion }
  return {}
}
