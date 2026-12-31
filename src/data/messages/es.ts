export const es = {
	nav: { apps: "Aplicaciones", experience: "Experiencia" },
	language: { label: "English", name: "Read this page in English" },
	theme: { label: "Cambiar el tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
	contact: { email: "Correo" },
	home: {
		title: "Jotis - ciberseguridad y aplicaciones",
		description:
			"Soy Jotis, jefe de ciberseguridad y desarrollador. Aquí están las aplicaciones que construyo.",
		heading: "Soy Jotis. Protejo sistemas y construyo aplicaciones.",
		intro: "Soy jefe de ciberseguridad en Becall, en España, y desarrollador de software. Además, hago mis propias aplicaciones.",
		seeApps: "Ver las aplicaciones",
		write: "Escríbeme",
		photo: "Jotis, de pie en un parque, con un jersey claro",
		storyHeading: "Cómo he llegado hasta aquí",
		bots: {
			when: "Con 15 años",
			heading: "Empecé haciendo bots de Discord",
			text: "Estaba en servidores bastante grandes, como los de «osu!», y me puse a hacerles bots. Tenían un montón de comandos y la gente los usaba. Ahí descubrí lo que me gusta: hacer algo y que a alguien le sirva.",
			chat: {
				ask: "¿Qué sabe hacer este bot?",
				answer: "Tengo un montón de comandos. ¿Por dónde empezamos?",
				reply: "Por todos",
			},
		},
		web: {
			when: "Después",
			heading: "Hacía webs sin saber que existía React",
			text: "Empecé con Handlebars, Express y Firebase. Pasé por HTML y CSS a pelo, clonando aplicaciones para darles un diseño mejor, y luego por Bootstrap y Tailwind. He probado de todo hasta llegar a lo que uso hoy.",
			before: "Entonces",
			after: "Ahora",
		},
		servers: {
			when: "Mientras tanto",
			heading: "Mis servidores fueron mi escuela",
			text: "He tenido varios durante años, y en ellos he montado de todo: Plesk, GitLab y mis propias aplicaciones. Es donde más he aprendido, porque cuando algo se cae y el servidor es tuyo, lo levantas tú.",
			terminal: {
				title: "Mi servidor",
				panel: "Instalar Plesk",
				git: "Montar mi propio GitLab",
				deploy: "Publicar mis aplicaciones",
				warning: "Si se rompe, te toca a ti",
			},
		},
		work: {
			when: "2023",
			heading: "Entré de júnior y acabé de jefe de ciberseguridad",
			text: "Entré en Becall como desarrollador. Me había sacado el máster de ciberseguridad y en la empresa había un hueco, así que me dieron la oportunidad. Salió bien, y hoy llevo la ciberseguridad en España.",
			steps: {
				label: "Mi recorrido en Becall",
				security: "Ciberseguridad",
				securityText: "El hueco que había que cubrir",
			},
		},
		slice: {
			when: "2025",
			heading: "Cerré una aplicación mía por seguridad",
			text: "Byte & Slice acortaba enlaces. Con el máster vi el problema: cualquiera podía esconder una página maliciosa detrás de un enlace mío. Preferí quitarla a que alguien la usara para hacer daño.",
			link: {
				seen: "Lo que ves",
				slug: "fotos",
				real: "Adonde te lleva",
				target: "tu-banco-falso.example/entrar",
			},
		},
		quiz: {
			when: "2026",
			heading: "Un fin de semana, un test para mi novia",
			text: "Estudiaba para auxiliar veterinaria y necesitaba practicar, así que le hice Quiz Maker: preguntas tipo test, como las del carné de conducir. Aquella idea es hoy Iter, y ya no es solo para ella.",
			sample: {
				question: "¿Qué temperatura tiene un perro sano?",
				low: "36 °C",
				right: "38,5 °C",
				high: "41 °C",
				correct: "Eso es. Lo normal es entre 38 y 39 °C, más que una persona.",
				wrong: "No es esa. Prueba otra vez.",
			},
		},
		regula: {
			when: "Ese mismo año",
			heading: "Me harté de empezar de cero y creé Regula",
			text: "Llevo meses enteros de mi vida en Figma. Cada aplicación estrenaba su propio diseño, y siempre encontraba otro mejor. Un día dije basta e hice un sistema para todas: lo cambio en un sitio y cambia en todos. Pruébalo, elige un color y mira esta página.",
			picker: {
				label: "Color de la página",
				indigo: "Índigo",
				teal: "Turquesa",
				orange: "Naranja",
				badge: "Hecho con Regula",
				progress: "Ejemplo de barra de progreso",
				toggle: "Cambiar todo a la vez",
			},
		},
		appsHeading: "Y esto es lo que hago ahora",
		appsText: "Tres aplicaciones, un mismo sistema. Entra y trastea.",
		seeExperience: "Ver toda mi experiencia",
		contactHeading: "¿Hablamos?",
		contactText:
			"Me gustan los juegos, Twitch, la IA y cualquier cosa que lleve un servidor detrás. Si a ti también, escríbeme.",
	},
	apps: {
		title: "Aplicaciones - jotis.me",
		description: "Las aplicaciones de Jotis: qué hace cada una y cómo entrar.",
		heading: "Aplicaciones",
		intro: "Las hago yo y comparten el mismo sistema de diseño.",
		status: { open: "Abierta", private: "Acceso privado", building: "En desarrollo" },
	},
	experience: {
		title: "Experiencia - jotis.me",
		description: "La trayectoria de Jotis en ciberseguridad y desarrollo de software.",
		heading: "Experiencia",
		intro: "Entré como desarrollador júnior y en un año pasé a sénior y a llevar la ciberseguridad.",
		present: "actualidad",
	},
	notFound: {
		title: "Esta página no existe",
		description: "Puede que la dirección esté mal escrita o que la página se haya retirado.",
		action: "Ir a la portada",
	},
	samples: {
		regula: { done: "Pagado", pending: "Pendiente", action: "Nuevo gasto", toggle: "Avisos por correo" },
		iter: { question: "¿Qué puerto usa HTTPS?", progress: "Avance de la lección" },
	},
};

/** The texts of the interface. The other languages have this same shape, so a missing text does not compile. */
export type Messages = typeof es;
