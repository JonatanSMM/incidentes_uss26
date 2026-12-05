// Punto de entrada del PDF: compone las secciones y devuelve el documento jsPDF.
// No toca el DOM ni el estado de Vue, por lo que se puede probar de forma aislada.
import { institucion } from '../../data/institucion'
import { crearLienzoPdf } from './crearLienzoPdf'
import {
  dibujarCabecera, dibujarIdentificacion, dibujarClasificacion, dibujarNaturaleza, dibujarNotificador,
} from './secciones'

export function generarReportePdf(reporte) {
  const lienzo = crearLienzoPdf()
  dibujarCabecera(lienzo, institucion.logoDataUrl, reporte.codigoUsuario || '—')
  dibujarIdentificacion(lienzo, reporte.formulario)
  dibujarClasificacion(lienzo, reporte.formulario)
  dibujarNaturaleza(lienzo, reporte)
  dibujarNotificador(lienzo, reporte.formulario)
  lienzo.dibujarPie(institucion.formato.piePagina)
  return lienzo.pdf
}

export function nombreArchivoPdf(fecha = new Date(), codigo) {
  const identificador = codigo ? `-${codigo.replace(/[^a-zA-Z0-9-]/g, '')}` : `-${fecha.toISOString().slice(0, 10)}`
  return `reporte-seguridad-paciente${identificador}.pdf`
}
