// Funciones de apoyo para las noticias del Noticiero. Las usan el listado
// (/radio/noticiero/) y la página de cada noticia, para que los dos muestren
// la foto, el video y la fecha de la misma forma.

/**
 * Saca el identificador de un video a partir del enlace que se pegó en el
 * formulario. Acepta las formas habituales de compartir un video:
 *   https://www.youtube.com/watch?v=ID
 *   https://youtu.be/ID
 *   https://www.youtube.com/live/ID   (transmisiones)
 *   https://www.youtube.com/shorts/ID
 *   https://www.youtube.com/embed/ID
 * o el identificador solo. Si el enlace no se reconoce devuelve undefined,
 * y la noticia se muestra con la foto en lugar del video.
 */
export function idYoutube(enlace?: string): string | undefined {
	if (!enlace) return undefined;
	const texto = enlace.trim();
	if (/^[\w-]{11}$/.test(texto)) return texto;

	const coincidencia = texto.match(
		/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
	);
	return coincidencia?.[1];
}

/** Miniatura que YouTube genera para cada video (formato horizontal). */
export function miniaturaYoutube(id: string) {
	return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Fecha en español, ej. "22 de agosto de 2026". */
export function fechaLarga(fecha: Date) {
	return fecha.toLocaleDateString('es-ES', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		// Las fechas del front matter quedan a medianoche UTC; sin esto, en
		// Colombia (UTC-5) se mostrarían como el día anterior.
		timeZone: 'UTC',
	});
}

/**
 * Primeras palabras del texto de la noticia, sin formato de Markdown ni
 * HTML. Se usa como resumen cuando la noticia no trae uno.
 */
export function extracto(cuerpo = '', maximo = 160) {
	const texto = cuerpo
		.replace(/<[^>]+>/g, ' ') // etiquetas HTML
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // imágenes
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // enlaces: queda solo el texto
		.replace(/^\s*(?:#+|>|[-*+]|\d+\.)\s+/gm, '') // títulos, citas y listas
		.replace(/[*_`~]/g, '') // negritas, cursivas y código
		.replace(/\s+/g, ' ')
		.trim();
	if (texto.length <= maximo) return texto;
	return texto.slice(0, maximo).replace(/\s+\S*$/, '') + '…';
}
