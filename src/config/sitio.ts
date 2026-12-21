// ============================================================================
// CONFIGURACIÓN CENTRAL DEL SITIO
// ============================================================================
// Este es el ÚNICO archivo que hay que editar para cambiar los datos que se
// repiten en todo el sitio: nombre, contacto, redes sociales, datos de la
// radio y las pestañas del menú. Ninguna página inventa estos datos por su
// cuenta: todas los leen de aquí.
//
// Todo lo que diga "TODO" es texto de ejemplo pendiente de reemplazar.
// ============================================================================

/** Identidad de la fundación. */
export const sitio = {
	// TODO: confirmar el nombre exacto como debe aparecer en el sitio.
	nombre: 'FundeUpia',
	nombreCompleto: 'Fundación FundeUpia',
	// Eslogan de la fundación. Se muestra debajo del título en la sección
	// principal del Inicio y en el pie de página.
	eslogan: 'Unidos, generando paz y progreso',
	// Foto de fondo de la sección principal del Inicio. Ruta dentro de
	// /public, escrita tal cual (con espacios y tildes): index.astro la
	// convierte en una dirección web válida. Si se cambia el nombre del
	// archivo, hay que cambiarlo también aquí.
	fondoInicio: '/fotos de fondo backgrouds/Rio_Upía_en_el_puente_el_secreto.jpg',
	// Se usa en la etiqueta <meta description> por defecto.
	descripcion:
		'Fundación para el Desarrollo del Upía – FundeUpia: más de 40 años contribuyendo al desarrollo social, económico, cultural y educativo de la región.',
	// Ruta del logo dentro de /public. Si se deja en '', el encabezado muestra
	// el nombre escrito en texto.
	// Las demás versiones del logo están en public/logo/ (ver LEEME.txt).
	logo: '/logo/fundeupia-logo-horizontal.svg',
	// Versión con letras blancas, para el pie de página (fondo azul). Si se
	// deja en '', el pie muestra el nombre escrito en texto.
	logoClaro: '/logo/fundeupia-logo-horizontal-blanco.svg',
};

/** Datos de contacto. Se muestran en el pie de página de TODAS las páginas. */
export const contacto = {
	// Números para llamadas y WhatsApp (los dos sirven para ambas cosas).
	// `digitos`: SOLO dígitos, con el indicativo del país (57) y sin espacios
	//            ni signos, como lo exigen los enlaces wa.me y tel:.
	// `visible`: el número escrito como se le muestra al visitante.
	// El PRIMERO de la lista es el que usan los botones de WhatsApp del sitio.
	telefonos: [
		{ digitos: '573208017360', visible: '320 801 7360' },
		{ digitos: '573108693481', visible: '310 869 3481' },
	],
	// Mensaje con el que se abre el chat de WhatsApp.
	mensajeWhatsapp: 'Hola FundeUpia, quisiera más información.',
	correo: 'fundeupiaoficial@gmail.com',
	direccion: 'Calle 11 # 11-36, Centro',
	ciudad: 'Villanueva, Casanare',
	// Horario de atención. Dejar en '' para que no se muestre.
	horarioAtencion: 'Lunes a viernes, 7:00 a.m. a 5:00 p.m.',
};

/**
 * Arma un enlace de WhatsApp con un mensaje ya escrito. Por defecto usa el
 * primer número de `contacto.telefonos` y el mensaje general.
 * No hace falta editarlo: cambia solo al cambiar los datos de arriba.
 */
export function enlaceWhatsapp(
	mensaje = contacto.mensajeWhatsapp,
	digitos = contacto.telefonos[0].digitos,
) {
	return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Redes sociales. Para quitar una red, borra su línea; para agregar otra,
 * copia una línea y cambia el nombre y la URL.
 * TODO: reemplazar por las URLs reales de las redes de la fundación.
 */
export const redes = [
	{ nombre: 'Facebook', url: 'https://facebook.com/TODO' },
	{ nombre: 'Instagram', url: 'https://instagram.com/TODO' },
	{ nombre: 'YouTube', url: 'https://youtube.com/@TODO' },
];

/** Datos de la emisora. */
export const radio = {
	nombre: 'Ondas del Upía',
	// Página web propia de la emisora. Dejar en '' para que no se muestre.
	web: 'https://www.ondasdelupia.com',
	// Municipios a los que llega la señal (se muestran en la portada de /radio/).
	cobertura: [
		'San Luis de Gaceno',
		'Santa María',
		'Campohermoso',
		'Sabanalarga',
		'Monterrey',
		'Tauramena',
		'Villanueva',
		'Barranca de Upía',
		'Cabuyaro',
	],
	frecuencia: '88.7 FM',
	// Horario de emisión al aire, en una línea.
	// TODO: reemplazar.
	horario: 'Todos los días, de 6:00 a.m. a 10:00 p.m.',
	// TODO: reemplazar por la frase de la emisora.
	lema: 'La voz de nuestra comunidad',

	// --------------------------------------------------------------------
	// INTERRUPTOR DEL BOTÓN FLOTANTE "RADIO EN VIVO"
	// --------------------------------------------------------------------
	// false = el botón NO se muestra en ninguna página (situación actual,
	//         porque la emisora todavía solo transmite al aire).
	// true  = el botón aparece fijo en la esquina inferior de todas las
	//         páginas y lleva a /radio/en-vivo/.
	// Cuando la radio esté montada, cambiar SOLO esta línea a true.
	radioEnVivo: false,

	// --------------------------------------------------------------------
	// TRANSMISIÓN EN VIVO POR YOUTUBE (dentro de la página /radio/en-vivo/)
	// --------------------------------------------------------------------
	// Mientras `activa` sea false, la página muestra un aviso de
	// "próximamente" en lugar del reproductor. Para activarla:
	//   1. poner `activa: true`
	//   2. pegar en `videoId` el identificador del video de YouTube
	//      (la parte después de "v=" en la URL, ej. 'dQw4w9WgXcQ')
	transmision: {
		activa: false,
		videoId: '',
	},

	/**
	 * Programación por días. Cada día tiene su lista de programas con hora,
	 * nombre y quién lo presenta.
	 * TODO: reemplazar toda esta programación por la real.
	 */
	programacion: [
		{
			dia: 'Lunes a viernes',
			programas: [
				{ hora: '6:00 a.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
				{ hora: '9:00 a.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
				{ hora: '12:00 m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
				{ hora: '4:00 p.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
			],
		},
		{
			dia: 'Sábados',
			programas: [
				{ hora: '7:00 a.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
				{ hora: '11:00 a.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
			],
		},
		{
			dia: 'Domingos',
			programas: [
				{ hora: '8:00 a.m.', nombre: 'TODO: Nombre del programa', presenta: 'TODO: Presentador' },
			],
		},
	],

	/**
	 * Presentadores de la emisora.
	 * `foto`: ruta dentro de /public (ej. '/equipo/nombre.jpg'). Si se deja
	 * en '', se muestra un círculo con las iniciales.
	 * TODO: reemplazar por los presentadores reales.
	 */
	presentadores: [
		{ nombre: 'TODO: Nombre y apellido', programa: 'TODO: Programa que presenta', foto: '' },
		{ nombre: 'TODO: Nombre y apellido', programa: 'TODO: Programa que presenta', foto: '' },
		{ nombre: 'TODO: Nombre y apellido', programa: 'TODO: Programa que presenta', foto: '' },
	],

	/**
	 * Tarifario de pauta publicitaria (página /radio/cronograma-y-tarifario/).
	 * Cada fila es un servicio con su detalle y su precio, escritos tal como
	 * se le muestran al visitante. Para quitar o agregar servicios, borra o
	 * copia una línea.
	 * TODO: reemplazar por las tarifas reales.
	 */
	tarifario: {
		// Texto pequeño debajo de la tabla. Dejar en '' para que no se muestre.
		nota: 'TODO: Precios en pesos colombianos. Consulta descuentos por paquetes.',
		// Mensaje con el que se abre WhatsApp desde el botón "Quiero pautar".
		mensajeWhatsapp: 'Hola, quisiera información para pautar en la radio.',
		tarifas: [
			{ servicio: 'TODO: Cuña de 30 segundos', detalle: 'TODO: Por emisión', precio: 'TODO: $00.000' },
			{ servicio: 'TODO: Mención en vivo', detalle: 'TODO: Por mención', precio: 'TODO: $00.000' },
			{ servicio: 'TODO: Paquete mensual', detalle: 'TODO: 30 cuñas al mes', precio: 'TODO: $000.000' },
			{ servicio: 'TODO: Patrocinio de programa', detalle: 'TODO: Por mes', precio: 'TODO: $000.000' },
		],
	},
};

/** Un recuadro del organigrama. `nombre` puede quedar en '' (solo cargo). */
export interface CargoOrganigrama {
	cargo: string;
	nombre: string;
}

/**
 * Organigrama de la fundación (página /nosotros/). La forma del árbol está
 * fija en nosotros.astro; aquí solo se cambian cargos y nombres. Para
 * agregar o quitar personas del último nivel, se agrega o borra una línea
 * en `equipo`.
 */
export const organigrama = {
	asamblea: { cargo: 'Asamblea General', nombre: '' },
	// Va al lado de la Asamblea (control).
	revisorFiscal: { cargo: 'Revisor fiscal', nombre: 'Hildebrando Dueñas' },
	consejo: { cargo: 'Consejo Directivo 2025-2027', nombre: 'Rodrigo Rueda – Presidente' },
	direccion: { cargo: 'Directora ejecutiva', nombre: 'Andrea Guevara' },
	// Van a los lados de la Dirección (apoyo externo).
	asesoriaJuridica: { cargo: 'Asesoría jurídica', nombre: 'Andrés Salas' },
	asesoriaContable: { cargo: 'Asesoría contable', nombre: 'Katherine Mendoza' },
	// Último nivel, debajo de la Dirección.
	equipo: [
		{ cargo: 'Periodista', nombre: '' },
		{ cargo: 'Asistente administrativa', nombre: 'Ady Bohórquez' },
		{ cargo: 'Operadores técnicos', nombre: 'Jorge Sastoque y Carlos Escobar' },
		{ cargo: 'Servicios generales', nombre: 'Marina Torres' },
	],
} satisfies Record<string, CargoOrganigrama | CargoOrganigrama[]>;

/**
 * Documentos de transparencia (sección de /nosotros/).
 * Los PDFs se suben a la carpeta public/documentos/ y aquí se pone la ruta.
 * Mientras `archivo` esté en '', la fila aparece marcada como "pendiente de
 * publicar" y sin enlace: así la sección no queda con enlaces rotos antes de
 * tener los documentos.
 * TODO: subir los PDFs y completar la ruta de cada uno.
 */
export const documentos = [
	{ nombre: 'Informe de gestión', anio: '2025', archivo: '/documentos/informe-gestion-2025.pdf' },
	{ nombre: 'Estados financieros', anio: '2025', archivo: '/documentos/estados-financieros-2025.pdf' },
	{
		nombre: 'Certificado de existencia y representación legal',
		anio: '2026',
		archivo: '/documentos/certificado-camara-comercio.pdf',
	},
	{ nombre: 'Estatutos de la fundación', anio: '2026', archivo: '/documentos/estatutos-2026.pdf' },
];

/** Una pestaña del menú. `hijos` son las sub-entradas que se despliegan. */
export interface ItemMenu {
	texto: string;
	href: string;
	/** Frase corta para la tarjeta que se muestra en la página del padre. */
	descripcion?: string;
	hijos?: ItemMenu[];
}

/**
 * Pestañas del menú principal. El orden de esta lista es el del menú, y el
 * orden de `hijos` es el del submenú. En escritorio los hijos se despliegan
 * al pasar el mouse por la pestaña; en celular se ven debajo de ella, con
 * sangría.
 */
export const navegacion: ItemMenu[] = [
	{ texto: 'Inicio', href: '/' },
	{ texto: 'Nosotros', href: '/nosotros/' },
	{ texto: 'Proyectos', href: '/proyectos/' },
	{ texto: 'Servicios', href: '/servicios/' },
	{
		texto: 'Radio',
		href: '/radio/',
		hijos: [
			{
				texto: 'Radio en vivo',
				href: '/radio/en-vivo/',
				descripcion: 'Escúchanos, conoce la frecuencia y a nuestros presentadores.',
			},
			{
				texto: 'Cronograma y tarifario',
				href: '/radio/cronograma-y-tarifario/',
				descripcion: 'La programación por días y las tarifas para pautar.',
			},
			{
				texto: 'Noticiero',
				href: '/radio/noticiero/',
				descripcion: 'Las noticias de la emisora y de la comunidad.',
			},
		],
	},
];
