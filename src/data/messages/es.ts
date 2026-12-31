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
		appsHeading: "Lo que estoy construyendo",
		aboutHeading: "Empecé con bots de Discord",
		about: "Eran para servidores de «osu!», y yo era muy joven. Desde entonces programo para crear cosas, no por el código en sí. Si algo se puede hacer mejor, busco cómo.",
		nowHeading: "Ahora",
		seeExperience: "Ver toda mi experiencia",
		contactHeading: "¿Hablamos?",
		contactText: "Escríbeme si quieres comentar algo de lo que has visto aquí.",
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
