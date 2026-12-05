import { categorias as catalogoPredeterminado } from '../data/catalogo'
import { solicitarAppsScript } from './consultarReportesSeguridad'

export function normalizarCatalogoClasificaciones(valorCatalogo) {
  if (!Array.isArray(valorCatalogo)) {
    throw new Error('El servidor devolvió un catálogo de clasificaciones inválido.')
  }

  return valorCatalogo.map((categoria, indiceCategoria) => {
    if (!categoria || typeof categoria !== 'object' || Array.isArray(categoria)) {
      throw new Error(`La categoría ${indiceCategoria + 1} del catálogo tiene un formato inválido.`)
    }

    const { id, titulo, desc } = categoria
    const codigo = typeof categoria.codigo === 'string' && categoria.codigo.trim()
      ? categoria.codigo.trim()
      : categoria.opciones?.[0]?.codigo?.split('.')[0]
        || (typeof id === 'string' ? id.toLocaleUpperCase() : '')
    if (![id, codigo, titulo, desc].every(valor => typeof valor === 'string' && valor.trim())) {
      throw new Error(`La categoría ${indiceCategoria + 1} del catálogo está incompleta.`)
    }
    if (!Array.isArray(categoria.opciones)) {
      throw new Error(`Las opciones de la categoría ${codigo} tienen un formato inválido.`)
    }

    return {
      id: id.trim(),
      codigo: codigo.trim(),
      titulo: titulo.trim(),
      desc: desc.trim(),
      activa: typeof categoria.activa === 'boolean' ? categoria.activa : true,
      opciones: categoria.opciones.map((opcion, indiceOpcion) => {
        if (!opcion || typeof opcion !== 'object' || Array.isArray(opcion)
          || typeof opcion.codigo !== 'string' || !opcion.codigo.trim()
          || typeof opcion.descripcion !== 'string' || !opcion.descripcion.trim()) {
          throw new Error(`La opción ${indiceOpcion + 1} de ${codigo} tiene un formato inválido.`)
        }
        return {
          codigo: opcion.codigo.trim(),
          descripcion: opcion.descripcion.trim(),
          activa: typeof opcion.activa === 'boolean' ? opcion.activa : true,
        }
      }),
    }
  })
}

export function obtenerCatalogoPredeterminado() {
  return normalizarCatalogoClasificaciones(catalogoPredeterminado)
}

export async function obtenerCatalogoClasificaciones() {
  const resultado = await solicitarAppsScript(
    { action: 'obtenerCatalogoClasificaciones' },
    'obtener el catálogo de clasificaciones',
  )

  if (resultado.catalogo !== null && !Array.isArray(resultado.catalogo)) {
    throw new Error('El servidor devolvió un catálogo de clasificaciones inválido.')
  }

  return {
    catalogo: resultado.catalogo === null
      ? null
      : normalizarCatalogoClasificaciones(resultado.catalogo),
  }
}

