// Capa de bajo nivel del PDF: documento jsPDF + cursor vertical + primitivas de dibujo reutilizables.
import { jsPDF } from 'jspdf'

const TINTA = [35, 42, 52]
const GRIS = [225, 229, 234]

export function crearLienzoPdf() {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const margen = 12
  const ancho = pdf.internal.pageSize.getWidth() - margen * 2
  const altoPagina = pdf.internal.pageSize.getHeight()
  const limiteInferior = altoPagina - 18
  const tinta = TINTA
  const gris = GRIS
  let y = margen

  function nuevaPagina() {
    pdf.addPage()
    y = margen
  }

  function asegurarEspacio(alto) {
    if (y + alto > limiteInferior) nuevaPagina()
  }

  function avanzar(alto) {
    y += alto
  }

  function encabezadoSeccion(titulo) {
    asegurarEspacio(9)
    pdf.setFillColor(...gris)
    pdf.setDrawColor(...tinta)
    pdf.rect(margen, y, ancho, 7, 'FD')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(9)
    pdf.setTextColor(...tinta)
    pdf.text(titulo, margen + 2, y + 4.8)
    y += 7
  }

  function campo(x, anchoCampo, alto, etiqueta, valor, tamano = 8) {
    pdf.setDrawColor(...tinta)
    pdf.rect(x, y, anchoCampo, alto)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.setTextColor(...tinta)
    pdf.text(etiqueta, x + 1.5, y + 3.2)
    pdf.setFontSize(tamano)
    const lineas = pdf.splitTextToSize(valor || '—', anchoCampo - 3)
    pdf.text(lineas.slice(0, Math.max(1, Math.floor((alto - 5) / 3.5))), x + 1.5, y + 7.2)
  }

  function parrafo(etiqueta, texto) {
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8.5)
    const lineas = pdf.splitTextToSize(texto || 'No especificadas', ancho - 6)
    let primeraLinea = true

    while (lineas.length) {
      if (limiteInferior - y < (primeraLinea ? 15 : 8)) nuevaPagina()
      const cantidad = Math.min(lineas.length, Math.max(1, Math.floor((limiteInferior - y - (primeraLinea ? 11 : 4)) / 4)))
      const bloque = lineas.splice(0, cantidad)
      const alto = (primeraLinea ? 11 : 4) + bloque.length * 4
      asegurarEspacio(alto)
      pdf.setDrawColor(...tinta)
      pdf.rect(margen, y, ancho, alto)
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(7)
      pdf.setTextColor(...tinta)
      pdf.text(primeraLinea ? etiqueta : `${etiqueta} (continuación)`, margen + 2, y + 3.2)
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(8.5)
      pdf.text(bloque, margen + 2, y + (primeraLinea ? 8 : 3))
      y += alto
      primeraLinea = false
    }
  }

  function tituloCategoria(titulo) {
    asegurarEspacio(8)
    pdf.setFillColor(...gris)
    pdf.setDrawColor(...tinta)
    pdf.rect(margen, y, ancho, 7, 'FD')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.setTextColor(...tinta)
    pdf.text(pdf.splitTextToSize(titulo, ancho - 4), margen + 2, y + 4.8)
    y += 7
  }

  function opcionSeleccionada(opcion) {
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    const texto = typeof opcion === 'string' ? opcion : `${opcion.codigo} - ${opcion.descripcion}`
    const lineas = pdf.splitTextToSize(texto, ancho - 16)
    const alto = Math.max(7, lineas.length * 3.8 + 2)
    asegurarEspacio(alto)
    pdf.setDrawColor(...tinta)
    pdf.rect(margen, y, ancho, alto)
    pdf.rect(margen + 2, y + (alto - 3.2) / 2, 3.2, 3.2)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(7)
    pdf.text('X', margen + 2.65, y + alto / 2 + 1)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.text(lineas, margen + 8, y + (alto - lineas.length * 3.8) / 2 + 3)
    y += alto
  }

  function dibujarPie(textoPie) {
    const paginas = pdf.internal.getNumberOfPages()
    for (let pagina = 1; pagina <= paginas; pagina += 1) {
      pdf.setPage(pagina)
      pdf.setDrawColor(160, 168, 178)
      pdf.line(margen, altoPagina - 13, margen + ancho, altoPagina - 13)
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(7)
      pdf.setTextColor(90, 98, 108)
      pdf.text(textoPie, margen, altoPagina - 8)
      pdf.text(`${pagina} / ${paginas}`, margen + ancho, altoPagina - 8, { align: 'right' })
    }
  }

  return {
    pdf, margen, ancho, tinta, gris,
    get y() { return y },
    avanzar, asegurarEspacio,
    encabezadoSeccion, campo, parrafo, tituloCategoria, opcionSeleccionada, dibujarPie,
  }
}
