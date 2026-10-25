// Define aquí las "colecciones" de contenido del sitio: qué carpetas existen
// dentro de src/content y qué campos (front matter) debe tener cada archivo.
// Astro valida cada entrada .md contra este esquema al compilar, así que si
// falta un campo obligatorio o el tipo no coincide, el build falla con un
// mensaje claro en vez de romperse en producción.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Campo de texto opcional. Pages CMS guarda los campos que se dejan vacíos
// como "" o null; aquí ambos se convierten en undefined, para que las
// páginas solo tengan que preguntar "¿hay valor o no?".
const textoOpcional = z
	.string()
	.nullish()
	.transform((valor) => valor?.trim() || undefined);

// Noticias del Noticiero de la radio (/radio/noticiero/). Normalmente NO se
// escriben a mano: se crean desde el formulario de Pages CMS (configurado en
// .pages.yml, en la raíz del repo), que guarda aquí un .md por noticia.
// Si se cambia un campo aquí, hay que cambiarlo también en .pages.yml.
const noticias = defineCollection({
	// glob() le dice a Astro dónde están los archivos de esta colección:
	// todos los .md dentro de src/content/noticias.
	loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
	schema: z.object({
		titulo: z.string(),
		// Se escribe como texto (ej. 2026-08-20) y z.coerce.date() lo
		// convierte automáticamente a un objeto Date.
		fecha: z.coerce.date(),
		// Foto horizontal (ruta dentro de /public, ej. '/noticias/foto.jpg').
		imagen: textoOpcional,
		// Enlace de YouTube, en cualquiera de sus formas (youtube.com/watch?v=,
		// youtu.be/, /live/...). Si hay video, se muestra en lugar de la foto.
		video: textoOpcional,
		// Frase corta para la tarjeta del listado. Si falta, se usa el
		// comienzo del texto de la noticia.
		resumen: textoOpcional,
		autor: textoOpcional.transform((valor) => valor ?? 'Fundación FundeUpia'),
	}),
});

// Proyectos de la fundación. Cada proyecto es un archivo .md dentro de
// src/content/proyectos/ y el nombre del archivo define su URL:
// "huertas-comunitarias.md" se publica en /proyectos/huertas-comunitarias/.
const proyectos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
	schema: z.object({
		titulo: z.string(),
		// Frase corta que se muestra en la tarjeta del listado y del Inicio.
		resumen: z.string(),
		// Ruta de la imagen dentro de /public (ej. '/proyectos/huertas.jpg').
		// Es opcional: si falta, la tarjeta muestra un recuadro de relleno.
		imagen: z.string().optional(),
		// Se escribe como texto (ej. 2026-03-15) y se convierte a fecha.
		fecha: z.coerce.date(),
		// true = aparece también en las tarjetas destacadas del Inicio.
		destacado: z.boolean().default(false),
	}),
});

export const collections = { noticias, proyectos };
