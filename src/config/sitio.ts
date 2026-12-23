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
	nombreCompleto: 'Fundación para el Desarrollo del Upía',
	// Eslogan de la fundación. Se muestra debajo del título en la sección
	// principal del Inicio y en el pie de página.
	eslogan: 'Unidos, generando paz y progreso',
	// Foto de fondo de la sección principal del Inicio. Ruta dentro de
	// /public (los fondos van en public/fondos/). Si se cambia el nombre del
	// archivo, hay que cambiarlo también aquí.
	fondoInicio: '/fondos/background-1.jpg',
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
 */
export const redes = [
	{ nombre: 'Facebook FundeUpia', url: 'https://www.facebook.com/fundeupia.villanueva' },
	{
		nombre: 'Facebook Ondas del Upía',
		url: 'https://www.facebook.com/profile.php?id=61572934645655',
	},
	{ nombre: 'YouTube Ondas del Upía', url: 'https://www.youtube.com/@ondasdelupia' },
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
	// INTERRUPTOR DE LA PESTAÑA "NOTICIERO"
	// --------------------------------------------------------------------
	// false = el Noticiero no sale en el menú ni en la portada de la Radio, y
	//         se pide a los buscadores que no lo muestren. Las páginas siguen
	//         existiendo para quien tenga la dirección directa.
	// true  = vuelve a aparecer. Cambiar SOLO esta línea.
	mostrarNoticiero: false,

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
};

/** Un programa de la emisora (página /radio/parrilla-de-programacion/). */
export interface Programa {
	nombre: string;
	/** Frase corta debajo del nombre. Dejar en '' para que no se muestre. */
	descripcion: string;
	/**
	 * Horas en formato de 24 horas: '05:00', '17:00'. Si se dejan las dos en
	 * '', la franja sale sin hora (solo para franjas sin banner).
	 */
	inicio: string;
	fin: string;
	/**
	 * Ruta del banner dentro de /public (horizontal, 1280 x 720). Si se deja
	 * en '', sale como una línea delgada (así van la Franja Comercial y la
	 * Programación musical).
	 */
	banner: string;
	/** Color de fondo de la franja. Oscuro, porque lleva letra blanca. */
	color: string;
}

/**
 * Programas de la emisora. Aquí se cambia el horario, el nombre o el banner
 * de un programa; el cambio se ve en todos los días en que se emite.
 */
export const programas = {
	cafeCerrero: {
		nombre: 'Café Cerrero',
		descripcion: '',
		inicio: '05:00',
		fin: '06:00',
		banner: '/programacion/cafe-cerrero.webp',
		color: '#5a3420',
	},
	franjaComercial: {
		nombre: 'Franja Comercial',
		descripcion: '',
		inicio: '06:00',
		fin: '06:30',
		banner: '',
		color: '#00143d',
	},
	noticiero: {
		nombre: 'Noticiero',
		descripcion: '¡Somos tu voz! #Cuénteme',
		inicio: '06:30',
		fin: '08:00',
		banner: '/programacion/noticiero.webp',
		color: '#1f5f8f',
	},
	saludAlAire: {
		nombre: 'Salud al Aire y en la Red',
		descripcion: 'Veeduría de Salud y Asociación de Usuarios del Hospital Local de Villanueva',
		inicio: '08:30',
		fin: '08:55',
		banner: '/programacion/salud-al-aire.webp',
		color: '#1d3fbf',
	},
	mujeres: {
		nombre: 'Mujeres unidas en el trabajo',
		descripcion: 'Unidas en el trabajo, logramos más',
		inicio: '08:30',
		fin: '08:55',
		banner: '/programacion/mujeres-unidas.webp',
		color: '#5a2f62',
	},
	raices: {
		nombre: 'Raíces de mi Piel',
		descripcion: 'Cultura, valores, gastronomía y tradición afrocolombiana',
		inicio: '08:30',
		fin: '08:55',
		banner: '/programacion/raices-de-mi-piel.webp',
		color: '#6b2f1c',
	},
	trochando: {
		nombre: 'Trochando Trochando',
		descripcion: 'Por los caminos del Llano',
		inicio: '09:00',
		fin: '11:00',
		banner: '/programacion/trochando-trochando.webp',
		color: '#a83817',
	},
	ranchenatos: {
		nombre: 'Ranchenatos',
		descripcion: 'Rancheras y vallenatos',
		inicio: '11:00',
		fin: '13:00',
		banner: '/programacion/ranchenatos.webp',
		color: '#0f5fa8',
	},
	tardesDeOnda: {
		nombre: 'Tardes de Onda',
		descripcion: '',
		inicio: '15:00',
		fin: '17:00',
		banner: '/programacion/tardes-de-onda.webp',
		color: '#8a2468',
	},
	alCaerLaTarde: {
		nombre: 'Llaneros al Caer la Tarde',
		descripcion: '',
		inicio: '17:00',
		fin: '19:00',
		banner: '/programacion/llaneros-al-caer-la-tarde.webp',
		color: '#7a4310',
	},
	popularisimo: {
		nombre: 'Popularísimo',
		descripcion: '',
		inicio: '19:00',
		fin: '21:00',
		banner: '/programacion/popularisimo.webp',
		color: '#8e2430',
	},
	diasJoropos: {
		nombre: 'Llaneros Días Joropos',
		descripcion: 'Joropo para arrancar la mañana',
		inicio: '06:00',
		fin: '08:00',
		banner: '/programacion/llaneros-dias-joropos.webp',
		color: '#1b6655',
	},
	comunales: {
		nombre: 'Comunales en Acción',
		descripcion: '',
		inicio: '09:00',
		fin: '09:55',
		banner: '/programacion/comunales-en-accion.webp',
		color: '#2d6b3a',
	},
	programacionMusical: {
		nombre: 'Programación musical',
		descripcion: '',
		inicio: '',
		fin: '',
		banner: '',
		color: '#00143d',
	},
} satisfies Record<string, Programa>;

/** Un día de la parrilla: una pestaña de la página. */
export interface DiaParrilla {
	dia: string;
	/** Nombre corto para la pestaña. */
	corto: string;
	/** Programas en el orden en que se emiten (nombres de `programas`). */
	programas: (keyof typeof programas)[];
	/** Texto que se muestra si el día no tiene programas. */
	mensaje?: string;
}

/** Parrilla semanal, de lunes a domingo (deben ir los siete días). */
export const parrilla: DiaParrilla[] = [
	{
		dia: 'Lunes',
		corto: 'Lun',
		programas: [
			'cafeCerrero',
			'franjaComercial',
			'noticiero',
			'saludAlAire',
			'trochando',
			'ranchenatos',
			'tardesDeOnda',
			'alCaerLaTarde',
			'popularisimo',
		],
	},
	{
		dia: 'Martes',
		corto: 'Mar',
		programas: [
			'cafeCerrero',
			'franjaComercial',
			'noticiero',
			'mujeres',
			'trochando',
			'ranchenatos',
			'tardesDeOnda',
			'alCaerLaTarde',
			'popularisimo',
		],
	},
	{
		dia: 'Miércoles',
		corto: 'Mié',
		programas: [
			'cafeCerrero',
			'franjaComercial',
			'noticiero',
			'raices',
			'trochando',
			'ranchenatos',
			'tardesDeOnda',
			'alCaerLaTarde',
			'popularisimo',
		],
	},
	{
		dia: 'Jueves',
		corto: 'Jue',
		programas: [
			'cafeCerrero',
			'franjaComercial',
			'noticiero',
			'trochando',
			'ranchenatos',
			'tardesDeOnda',
			'alCaerLaTarde',
			'popularisimo',
		],
	},
	{
		dia: 'Viernes',
		corto: 'Vie',
		programas: [
			'cafeCerrero',
			'franjaComercial',
			'noticiero',
			'trochando',
			'ranchenatos',
			'tardesDeOnda',
			'alCaerLaTarde',
			'popularisimo',
		],
	},
	{
		dia: 'Sábado',
		corto: 'Sáb',
		programas: ['diasJoropos', 'comunales', 'programacionMusical'],
	},
	{
		dia: 'Domingo',
		corto: 'Dom',
		programas: [],
		mensaje: 'Los domingos solo hay programación musical.',
	},
];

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
				texto: 'Parrilla de programación',
				href: '/radio/parrilla-de-programacion/',
				descripcion: 'Los programas de cada día, con su horario.',
			},
			// Se muestra u oculta con `radio.mostrarNoticiero`.
			...(radio.mostrarNoticiero
				? [
						{
							texto: 'Noticiero',
							href: '/radio/noticiero/',
							descripcion: 'Las noticias de la emisora y de la comunidad.',
						},
					]
				: []),
		],
	},
];
