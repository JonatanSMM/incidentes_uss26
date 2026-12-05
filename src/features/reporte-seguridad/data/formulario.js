// Estados iniciales. Son funciones para devolver un objeto nuevo cada vez (útil al limpiar).
import { categorias } from './catalogo'

export function fechaHoraLocalActual() {
  const ahora = new Date()
  const dosDigitos = valor => String(valor).padStart(2, '0')
  return `${ahora.getFullYear()}-${dosDigitos(ahora.getMonth() + 1)}-${dosDigitos(ahora.getDate())}T${dosDigitos(ahora.getHours())}:${dosDigitos(ahora.getMinutes())}`
}

export const formularioInicial = () => ({
  fechaNotificacion: fechaHoraLocalActual(), servicio: '', servicioOtro: '', personal: '', colegiatura: '',
  clasificacion: '', gravedad: '',
  nombres: '', numeroHistoriaClinica: '', grupoEtario: '', sexo: '', diagnostico: '',
  fechaSuceso: '', turno: '',
})

export const detalleInicial = () => ({ descripcion: '', consecuencias: '', medidas: '' })

export const seleccionInicial = (catalogo = categorias) => Object.fromEntries(catalogo.map(c => [c.id, []]))
