// Datos de la institución (marca, textos del formato PDF). Cambiar aquí para otro hospital.
import logoUrl from '../../../assets/HLMCH.png'
import logoDataUrl from '../../../assets/HLMCH.png?inline'

export const institucion = {
  nombre: 'Hospital Las Mercedes',
  logoUrl, // para <img>
  logoDataUrl, // para incrustar en el PDF
  formato: {
    titulo: 'FICHA DE REGISTRO DE EVENTO RELACIONADO CON LA SEGURIDAD DEL PACIENTE',
    piePagina: 'Ficha de registro de evento relacionado con la seguridad del paciente',
  },
}
