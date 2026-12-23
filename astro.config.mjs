// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Dominio final del sitio (repo droa0602.github.io => se publica en la raíz).
	site: 'https://droa0602.github.io',

	// El antiguo blog ahora es el Noticiero de la radio. Estas redirecciones
	// hacen que los enlaces viejos que alguien haya compartido sigan
	// funcionando y lleven a la noticia correspondiente.
	redirects: {
		'/blog': '/radio/noticiero',
		'/blog/[slug]': '/radio/noticiero/[slug]',
		// La página cambió de nombre al publicar la parrilla real.
		'/radio/cronograma-y-tarifario': '/radio/parrilla-de-programacion',
	},
});
