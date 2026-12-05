// Arma el objeto que se entrega por el evento y que consume el generador de PDF.
import { CLASIFICACION } from '../data/opciones'

export function construirReporte({ form, detalle, categoriasSeleccionadas, seleccion }) {
  return {
    codigo: globalThis.crypto.randomUUID().replaceAll('-', '').toUpperCase(),
    formulario: {
      ...form,
      gravedad: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO ? form.gravedad : '',
    },
    clasificaciones: categoriasSeleccionadas.map(c => ({ categoria: c.titulo, opciones: [...seleccion[c.id]] })),
    detalle: { ...detalle },
  }
}
