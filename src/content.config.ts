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
// "semillero.md" se publica en /proyectos/semillero/.
const proyectos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
	schema: z.object({
		titulo: z.string(),
		// Frase corta para la tarjeta del listado y del Inicio. Opcional.
		resumen: textoOpcional,
		// Ruta de la imagen dentro de /public (ej. '/proyectos/huertas.jpg').
		// Portada fija. Opcional: si falta, la tarjeta rota entre las primeras
		// tres fotos de `galeria`.
		imagen: textoOpcional,
		// false = no usar las fotos de la galería como portada.
		rotarPortada: z.boolean().default(true),
		// Se escribe como texto (ej. 2026-03-15) y se convierte a fecha. Opcional.
		fecha: z.coerce.date().optional(),
		// Posición en el listado: 1 sale primero.
		orden: z.number().default(99),
		// Fotos de la página del proyecto. `alt` describe la foto para quien no
		// la ve. `completa: true` la muestra sin recortar (afiches, verticales).
		galeria: z
			.array(z.object({ foto: z.string(), alt: z.string(), completa: z.boolean().default(false) }))
			.default([]),
		// Series de audio, cada una con sus capítulos. `aviso` es un texto corto
		// para las que todavía no tienen audios.
		series: z
			.array(
				z.object({
					titulo: z.string(),
					aviso: textoOpcional,
					capitulos: z.array(z.object({ titulo: z.string(), audio: z.string() })).default([]),
				}),
			)
			.default([]),
		// true = aparece también en las tarjetas destacadas del Inicio.
		destacado: z.boolean().default(false),
	}),
});

export const collections = { noticias, proyectos };
