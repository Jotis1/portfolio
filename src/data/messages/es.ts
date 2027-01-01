export const es = {
	language: { label: "English", name: "Read this page in English" },
	theme: { label: "Cambiar el tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
	contact: { email: "Correo", write: "Escríbeme" },
	home: {
		title: "Jotis - desarrollo y ciberseguridad",
		description:
			"Soy Jotis. Programo desde los quince años y ahora también me dedico a la ciberseguridad. Aquí están las dos cosas.",
		heading: "Soy Jotis.",
		claim: "Hago aplicaciones y freno ataques.",
		chat: {
			you: "Tú",
			sample: "Conversación inventada. Si me escribes, contesto yo.",
			dev: [
				"Necesito leer un Markdown sin subirlo a ningún sitio.",
				"Para eso hice Ornatus. Arrastras el archivo y no sale de tu navegador.",
				"¿Y si lo que necesito no existe?",
				"Entonces lo hago. A veces, antes de que me lo pidan.",
			],
			security: [
				"Me ha llegado este enlace. ¿Es de fiar?",
				"No lo abras. Lo miro yo.",
				"Creo que ya le he dado...",
				"Tranquilidad. Cierro tus sesiones y cambiamos la contraseña. Has hecho bien en decirlo.",
			],
		},
		intro: "Programo desde los quince años y ahora también me dedico a la ciberseguridad. Aquí están las dos cosas.",
		faces: { label: "Qué quieres ver", dev: "Desarrollo", security: "Ciberseguridad" },
		tools: "Con qué",
		dev: {
			apps: {
				heading: "Lo que he hecho",
				screenshot: "La portada de {app}",
				visit: "Abrir {app}",
				demo: {
					title: "Visitas de la web",
					stop: "Parar",
					play: "Reproducir",
					sample: "Las cifras son de muestra.",
					period: "Periodo",
					periods: ["Semana", "Mes", "Año"],
					points: [
						["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
						["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
						["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
					],
					visits: "Visitas",
					visitors: "Visitantes",
					time: "Tiempo medio",
					bounce: "Rebote",
					evolution: "Cómo van las visitas",
					series: ["Este periodo", "El anterior"],
					source: "Desde dónde entran",
					devices: ["Móvil", "Escritorio", "Tableta"],
				},
				chat: [
					"Buenas. ¿Hoy toca historia o toca miedo?",
					"Miedo. Con la luz apagada.",
					"La última vez gritó antes que el juego.",
					"Y los gatos, durmiendo tan tranquilos.",
					"Los únicos profesionales de esa casa.",
					"Primera vez que llego antes de que empiece.",
					"Ponte a gusto, que «ya casi» es un rato.",
				],
				session: "Una partida de Mandatum",
				regula: {
					name: "Regula",
					text: "Mi sistema de diseño: normas, estilos y componentes en React y Astro. Es la base de mis aplicaciones.",
				},
				iter: {
					name: "Iter",
					text: "Una aplicación para estudiar haciendo, no releyendo: lecciones cortas con actividades.",
				},
				scaena: {
					name: "Scaena",
					text: "La web de mi canal de Twitch y las herramientas de sus directos: lo que se ve en pantalla y el estudio donde se configura.",
				},
				ornatus: {
					name: "Ornatus",
					text: "Un lector de Markdown privado: arrastras un archivo y lo lees bien maquetado. Nada se guarda ni sale del navegador.",
				},
				licences: {
					name: "Licencias de una federación deportiva",
					text: "Solicitud, pago, licencia en PDF y panel de gestión. Trabajo para un cliente, en producción.",
				},
				mandatum: {
					name: "Mandatum",
					text: "La vida de un pueblo español, jugada escribiendo comandos en una terminal del navegador. En desarrollo.",
				},
			},
			how: {
				heading: "Cómo trabajo",
				items: [
					{
						title: "Diseño antes de programar",
						text: "Primero cómo se ve y cómo se usa. Luego el código.",
					},
					{
						title: "Un sistema común",
						text: "Mis aplicaciones comparten componentes, normas y marca. Arreglo una pieza una vez y sirve para todas.",
					},
					{
						title: "Que cargue rápido y lo use cualquiera",
						text: "Peso medido en cada cambio y accesibilidad comprobada en cada página.",
					},
					{
						title: "Todo escrito antes de hacerlo",
						text: "Cada cambio empieza por una propuesta y unas normas que una máquina comprueba.",
					},
				],
			},
		},
		security: {
			figures: {
				heading: "Las cifras",
				items: [
					{
						value: "4.000",
						label: "Personas en total, 800 de ellas en España.",
						share: { value: 20, label: "Parte de España" },
						tags: [],
					},
					{
						value: "3",
						label: "Países con los que trabajo.",
						tags: ["España", "Colombia", "Perú"],
					},
					{
						value: "A diario",
						label: "Alertas. Casi todas acaban siendo actividad normal, pero hay que mirarlas una a una.",
						tags: ["Equipos", "Cuentas", "Correo", "Red"],
					},
				],
			},
			reach: {
				heading: "Hasta dónde llego",
				text: "Una alerta no entiende de fronteras, así que la investigación tampoco.",
				items: [
					{ title: "Lo de España", text: "Lo llevo yo de principio a fin, con los técnicos." },
					{
						title: "Lo de otros países",
						text: "Casi siempre investigo yo. Luego le paso a su equipo qué ha ocurrido y qué hay que hacer, y ellos lo aplican.",
					},
					{
						title: "Lo compartido",
						text: "En los servicios que usamos todos funciona igual: miro la alerta venga de donde venga.",
					},
				],
			},
			day: {
				heading: "Un día cualquiera",
				inbox: {
					title: "Bandeja de hoy",
					sample: "Las alertas son inventadas.",
					columns: ["Alerta", "Dónde", "Cómo va"],
					states: { normal: "Actividad normal", blocked: "Bloqueada", review: "En revisión" },
					rows: [
						["Inicio de sesión a deshora", "Cuentas"],
						["Adjunto con macros", "Correo"],
						["Muchos intentos de contraseña", "Cuentas"],
						["Programa de acceso remoto", "Equipos"],
						["Enlace a una web recién creada", "Correo"],
						["Escaneo de puertos", "Red"],
					],
				},
				items: [
					"Reviso las alertas de equipos, cuentas, correo y red, y decido cuáles son de verdad.",
					"Atiendo lo que llega: «me ha llegado este enlace», «¿puedo usar este programa?», «¿esto es de fiar?».",
					"Cierro lo que se puede cerrar y dejo escrito lo que no.",
				],
			},
			areas: {
				heading: "En qué trabajo",
				items: [
					{
						title: "Detección y respuesta",
						text: "Reviso alertas, investigo incidentes y corto lo que haga falta. Lo que es seguro se contiene solo. Lo dudoso lo revisa una persona.",
					},
					{
						title: "Endurecer sistemas",
						text: "Servidores, cortafuegos, correo y servicios expuestos. Menos puertas abiertas y mejor cerradas.",
					},
					{
						title: "Vulnerabilidades y pruebas de intrusión",
						text: "Escaneos, parcheo por prioridad y un programa interno de pruebas con informes comparables entre ciclos.",
					},
					{
						title: "Identidad y accesos",
						text: "Quién entra, a qué y cómo lo demuestra. También la gente de fuera.",
					},
					{
						title: "Protección de datos",
						text: "Prevención de fugas, anonimización y una forma de compartir información confidencial que no sea un adjunto.",
					},
					{
						title: "Cumplimiento",
						text: "Evidencias para auditorías de ISO 27001 y del ENS, cuestionarios de seguridad y una plataforma de gestión de riesgos en pruebas.",
					},
					{
						title: "Automatización",
						text: "Herramientas propias para ordenar alertas, respuestas automáticas para lo repetitivo y paneles para ver cómo está todo.",
					},
					{
						title: "Planificación y normas",
						text: "Qué se protege primero, cuánto cuesta y qué software se puede usar. Todo documentado.",
					},
					{
						title: "Avisos a la plantilla",
						text: "Explico los engaños que circulan sin que haga falta ser informático para entenderlo.",
					},
				],
			},
			log: {
				heading: "Cosas que han pasado",
				text: "Sin detalles y no todas en el mismo sitio. Qué fue y cómo acabó.",
				more: "Ver las otras {count}",
				items: [
					{
						what: "Una cuenta de correo comprometida por phishing.",
						end: "Investigada, acotada y con el acceso cortado.",
					},
					{
						what: "Una vulnerabilidad crítica que ya se explotaba en internet.",
						end: "Servicio parado, revisado y migrado.",
					},
					{
						what: "Otra vulnerabilidad crítica recién publicada.",
						end: "Servidores revisados y apagado lo que no se usaba.",
					},
					{
						what: "Intentos de adivinar contraseñas contra un servicio expuesto.",
						end: "Ningún acceso, puerta cerrada.",
					},
					{
						what: "Intentos de entrar por un programa de acceso remoto.",
						end: "Ninguno lo consiguió, origen bloqueado.",
					},
					{
						what: "Un correo dirigido que suplantaba a una empresa conocida.",
						end: "Dominio bloqueado.",
					},
					{
						what: "Webs que imitan a organismos y servicios conocidos.",
						end: "Bloqueadas, con reglas de detección propias.",
					},
					{ what: "Páginas falsas que piden ejecutar un comando.", end: "Plantilla avisada." },
					{ what: "Un programa no deseado que se reinstalaba solo.", end: "Eliminado." },
					{
						what: "Una cuenta que se deshabilitaba sola una y otra vez.",
						end: "No era un ataque, era la sincronización.",
					},
					{ what: "El correo, caído tras una migración de DNS.", end: "Recuperado en horas." },
				],
			},
		},
		experience: { heading: "Experiencia", since: "Desde {year}", range: "De {from} a {to}" },
		education: {
			heading: "Formación",
			items: [
				{ title: "Máster de FP en Ciberseguridad en Entornos TI", place: "Universae", detail: "FP" },
				{
					title: "Doble titulación en Desarrollo de Aplicaciones Web y Multiplataforma",
					place: "Universae",
					detail: "FP",
				},
				{
					title: "CrowdStrike Certified Falcon Responder (CCFR)",
					place: "CrowdStrike",
					detail: "Certificación",
				},
				{
					title: "Certified Information Systems Security Professional (CISSP)",
					place: "ISC2",
					detail: "En preparación",
				},
			],
		},
		about: {
			heading: "Sobre mí",
			text: [
				"Me llamo Juan Manuel, pero prefiero que me llamen Jotis. Empecé haciendo bots de Discord para servidores grandes. Luego vinieron las webs, las aplicaciones y, más tarde, la seguridad.",
				"Si algo se puede hacer mejor, busco la manera. A veces me paso y lo mejoro antes de terminarlo. Mi sistema de diseño salió de ahí: me cansé de rehacer el mismo cada vez.",
				"Fuera del trabajo hago directos, casi siempre de juegos con historia. También de miedo, aunque lo paso mal. Tengo servidores propios en los que monto y rompo cosas, y dos gatos que solo hacen lo segundo.",
			],
			photo: "Jotis, de pie en un parque, con un jersey claro",
		},
	},
	notFound: {
		title: "Esta página no existe",
		description: "Puede que la dirección esté mal escrita o que la página se haya retirado.",
		action: "Ir a la portada",
	},
};

/** The texts of the interface. The other languages have this same shape, so a missing text does not compile. */
export type Messages = typeof es;
