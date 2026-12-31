export const es = {
	language: { label: "English", name: "Read this page in English" },
	theme: { label: "Cambiar el tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
	contact: { email: "Correo", github: "Perfil de GitHub", linkedin: "Perfil de LinkedIn" },
	home: {
		title: "Jotis - desarrollo y ciberseguridad",
		description:
			"Soy Jotis, desarrollador de software y jefe de ciberseguridad. Aquí están mi experiencia y mis proyectos.",
		nav: {
			label: "Secciones",
			skills: "Tecnologías",
			experience: "Experiencia",
			projects: "Proyectos",
			about: "Sobre mí",
		},
		news: { badge: "Novedad", text: "He creado Yoruverse" },
		alias: "Más conocido como Jotis",
		heading: "Soy Juan M. Cuellar",
		intro: "Desarrollador de software y jefe de ciberseguridad",
		stats: { projects: "Proyectos terminados", years: "Años de experiencia" },
		skillsHeading: "Tecnologías",
		skillsText: "Con lo que he trabajado",
		experienceHeading: "Mi experiencia",
		experienceText: "Aportando lo que sé desde 2023",
		present: "actualidad",
		projectsHeading: "Mis proyectos",
		projectsText: "Echa un vistazo a mi trabajo",
		noImage: "Sin imagen",
		seeGithub: "Ver mi GitHub",
		aboutHeading: "Sobre mí",
		aboutText: "Para conocernos mejor",
		about: [
			"Me llamo Juan Manuel, pero prefiero que me llamen Jotis. Empecé a programar muy joven, haciendo bots de Discord para servidores de «osu!».",
			"Siempre me ha gustado crear cosas, y el código es mi herramienta para hacerlo. No soy conformista: si algo se puede hacer mejor, busco la manera.",
			"Me gusta ayudar a mis compañeros y compartir lo que sé. Creo en el trabajo en equipo y en el compañerismo.",
		],
		photo: "Jotis, de pie en un parque, con un jersey claro",
	},
	notFound: {
		title: "Esta página no existe",
		description: "Puede que la dirección esté mal escrita o que la página se haya retirado.",
		action: "Ir a la portada",
	},
};

/** The texts of the interface. The other languages have this same shape, so a missing text does not compile. */
export type Messages = typeof es;
