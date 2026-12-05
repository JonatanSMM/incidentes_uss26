// Capa de contenido del PDF: cada función dibuja una sección del formato.
// Para cambiar el formato impreso, se edita aquí (no en el componente Vue).
import { institucion } from '../../data/institucion'
import { CLASIFICACION } from '../../data/opciones'

export function dibujarCabecera(l, logo, codigo) {
  const { pdf, margen, ancho, tinta, gris } = l
  const y = l.y
  const altoCabecera = 18
  const anchoLogo = 27
  const anchoCodigo = 38
  const anchoTitulo = ancho - anchoLogo - anchoCodigo
  pdf.setDrawColor(...tinta)
  pdf.rect(margen, y, anchoLogo, altoCabecera)
  pdf.rect(margen + anchoLogo, y, anchoTitulo, altoCabecera)
  pdf.rect(margen + anchoLogo + anchoTitulo, y, anchoCodigo, altoCabecera)
  pdf.addImage(logo, 'JPEG', margen + 5, y + 2, 16, 14)
  pdf.setFillColor(...gris)
  pdf.rect(margen + anchoLogo, y, anchoTitulo, 6, 'F')
  pdf.rect(margen + anchoLogo + anchoTitulo, y, anchoCodigo, 6, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(9)
  pdf.setTextColor(...tinta)
  pdf.text('FORMATO', margen + anchoLogo + anchoTitulo / 2, y + 4.2, { align: 'center' })
  pdf.text('CÓDIGO PÚBLICO:', margen + anchoLogo + anchoTitulo + anchoCodigo / 2, y + 4.2, { align: 'center' })
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(7.5)
  pdf.text(institucion.formato.titulo, margen + anchoLogo + anchoTitulo / 2, y + 11.2, { align: 'center' })
  const codigoX = margen + anchoLogo + anchoTitulo + anchoCodigo / 2
  const tamanoCodigo = Math.min(7.5, ((anchoCodigo - 4) * 7.5) / pdf.getTextWidth(codigo))
  pdf.setFontSize(tamanoCodigo)
  pdf.text(codigo, codigoX, y + 11.2, { align: 'center' })
  l.avanzar(altoCabecera)
}

export function dibujarIdentificacion(l, f) {
  const { margen, ancho } = l
  l.encabezadoSeccion('I. DATOS DE IDENTIFICACIÓN')
  const anchoNombre = 110
  l.campo(margen, anchoNombre, 13, 'Nombre del paciente', f.nombres)
  l.campo(margen + anchoNombre, ancho - anchoNombre, 13, 'N° de Historia Clínica', f.numeroHistoriaClinica)
  l.avanzar(13)
  const anchoColumna = ancho / 3
  l.campo(margen, anchoColumna, 13, 'Ambiente / Servicio', f.servicio)
  l.campo(margen + anchoColumna, anchoColumna, 13, 'Grupo Etario', f.grupoEtario)
  l.campo(margen + anchoColumna * 2, anchoColumna, 13, 'Sexo', f.sexo)
  l.avanzar(13)
  l.parrafo('Diagnóstico', f.diagnostico)
}

export function dibujarClasificacion(l, f) {
  const { pdf, margen, ancho, tinta } = l
  l.encabezadoSeccion('II. SEGÚN SU CLASIFICACIÓN DEL EVENTO')
  const esAdverso = f.clasificacion === CLASIFICACION.EVENTO_ADVERSO
  const opciones = [
    { texto: 'Incidente', seleccionado: f.clasificacion === CLASIFICACION.INCIDENTE },
    { texto: 'Evento Adverso Leve', seleccionado: esAdverso && f.gravedad === 'Leve' },
    { texto: 'Evento Adverso Moderado', seleccionado: esAdverso && f.gravedad === 'Moderado' },
    { texto: 'Evento Adverso Grave', seleccionado: esAdverso && f.gravedad === 'Grave' },
    { texto: 'Evento Centinela', seleccionado: esAdverso && f.gravedad === 'Muerte' },
  ]
  const anchoOpcion = ancho / opciones.length
  l.asegurarEspacio(11)
  const y = l.y
  opciones.forEach((opcion, indice) => {
    const x = margen + indice * anchoOpcion
    pdf.setDrawColor(...tinta)
    pdf.rect(x, y, anchoOpcion, 11)
    pdf.rect(x + 2, y + 3.7, 3.5, 3.5)
    if (opcion.seleccionado) {
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(8)
      pdf.text('X', x + 2.8, y + 6.5)
    }
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(6.5)
    pdf.text(pdf.splitTextToSize(opcion.texto, anchoOpcion - 9), x + 7, y + 4.5)
  })
  l.avanzar(11)
}

export function dibujarNaturaleza(l, { formulario: f, clasificaciones, detalle }) {
  const { pdf, margen, ancho, tinta } = l
  l.encabezadoSeccion('III. REGISTRO DE ERSP POR SU NATURALEZA')
  pdf.setFont('helvetica', 'italic')
  pdf.setFontSize(7)
  pdf.setTextColor(...tinta)
  pdf.text('Categorías y opciones seleccionadas:', margen + 1, l.y + 4)
  l.campo(margen + ancho - 74, 38, 8, 'Fecha del suceso', f.fechaSuceso, 7)
  l.campo(margen + ancho - 36, 36, 8, 'Turno', f.turno, 7)
  l.avanzar(9)

  clasificaciones.forEach(({ categoria, opciones }) => {
    l.tituloCategoria(categoria)
    opciones.forEach(l.opcionSeleccionada)
  })

  l.parrafo('Descripción del Evento Relacionado con la Seguridad del Paciente', detalle.descripcion)
  l.parrafo('Consecuencias para el paciente', detalle.consecuencias)
  l.parrafo('Medidas inmediatas adoptadas', detalle.medidas)
}

export function dibujarNotificador(l, f) {
  const { margen, ancho } = l
  l.asegurarEspacio(20)
  const anchoColumna = ancho / 3
  l.campo(margen, anchoColumna, 13, 'Grupo ocupacional del notificador', f.personal)
  l.campo(margen + anchoColumna, anchoColumna, 13, 'N.° de colegiatura', f.colegiatura)
  l.campo(margen + anchoColumna * 2, anchoColumna, 13, 'Fecha y hora de notificación', f.fechaNotificacion.replace('T', ' '))
  l.avanzar(13)
}
