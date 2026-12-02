/**
 * Los dos WhatsApp del consultorio, en un solo lugar.
 *
 * Aria es el bot: contesta al instante, a cualquier hora, y escala a la
 * asistente cuando no puede resolver o cuando el paciente pide una persona.
 * La asistente es humana y atiende en horario de oficina.
 *
 * Los botones de la página ("escríbenos", "agendar") van a Aria.
 * La línea de la asistente se muestra en contacto y en el footer, para quien
 * prefiera hablar con una persona desde el principio.
 *
 * Para devolver todo a la asistente —si Aria resulta no servir— basta cambiar
 * `destinoPrincipal` abajo. No hay que tocar ninguna página.
 */

export const ARIA = {
  /** WhatsApp Business API. Es el número que atiende el bot. */
  numero: '573171802160',
  visible: '+57 317 180 2160',
} as const

export const ASISTENTE = {
  /** WhatsApp de la asistente del consultorio. Lo contesta una persona. */
  numero: '573113154316',
  visible: '+57 311 315 4316',
} as const

export const HORARIO_ASISTENTE = 'Lun–Vie · 8:00 am – 5:00 pm'

/** A dónde van los botones de la página. Cambiar a ASISTENTE lo revierte todo. */
const destinoPrincipal = ARIA

/**
 * La frase que le dice a Aria de qué puerta viene el paciente.
 *
 * El mismo WhatsApp atiende dos servicios que no se parecen: lentes de contacto
 * aquí, prótesis ocular en protesisprolens.com. Aria muestra un menú distinto
 * según de dónde venga, y sin esta frase tiene que adivinarlo por las palabras
 * del mensaje. Adivina bien cuando el paciente menciona lentes, pero el botón
 * más usado del sitio dice solo "Hola, me interesa agendar una consulta", que no
 * sirve de pista: ahí Aria tendría que parar a preguntar antes de poder ayudar.
 *
 * Va en lenguaje natural y al final del mensaje, porque el paciente la ve en
 * WhatsApp antes de enviarla y puede borrarla. Un código tipo "[LE-01]" se
 * leería como spam.
 *
 * Debe coincidir con MARCA_ORIGEN.lentes en lib/origen.ts del bot.
 */
const MARCA_ORIGEN = 'Vengo de Lentes Especializados'

/** Lo que se manda cuando el botón no trae texto propio. */
const MENSAJE_POR_DEFECTO = 'Hola'

function conMarca(mensaje: string): string {
  const limpio = mensaje.trim()
  const puntuado = /[.!?]$/.test(limpio) ? limpio : `${limpio}.`
  return `${puntuado} ${MARCA_ORIGEN}.`
}

function enlace(destino: { numero: string }, mensaje?: string): string {
  const base = `https://wa.me/${destino.numero}`
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}

/**
 * Enlace del botón principal. Hoy va a Aria.
 *
 * Siempre lleva texto, incluso cuando quien llama no pasa ninguno: un enlace sin
 * texto deja al paciente frente a una conversación en blanco y a Aria sin saber
 * qué servicio busca.
 */
export function enlaceWhatsApp(mensaje?: string): string {
  const texto = mensaje?.trim() || MENSAJE_POR_DEFECTO
  return enlace(
    destinoPrincipal,
    destinoPrincipal === ARIA ? conMarca(texto) : texto,
  )
}

/** Enlace explícito a la asistente humana, para quien la pida. */
export function enlaceAsistente(mensaje?: string): string {
  return enlace(ASISTENTE, mensaje)
}
