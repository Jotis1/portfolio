export const es = {
	language: { label: "English", name: "Read this page in English" },
	theme: { label: "Cambiar el tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
	contact: { email: "Correo", github: "Perfil de GitHub", linkedin: "Perfil de LinkedIn" },
	home: {
		title: "Jotis - desarrollo y ciberseguridad",
		description:
			"Soy Jotis. Programo desde los quince años y ahora también me dedico a la ciberseguridad. Aquí están las dos cosas.",
		heading: "Soy Jotis",
		intro: "Programo desde los quince años y ahora también me dedico a la ciberseguridad. Aquí están las dos cosas.",
		faces: { label: "Qué quieres ver", dev: "Desarrollo", security: "Ciberseguridad" },
		tools: "Con qué",
		dev: {
			phrase: "Hago aplicaciones web de principio a fin: el diseño, el código y dónde se despliegan.",
			apps: {
				heading: "Lo que he hecho",
				screenshot: "La portada de {app}",
				visit: "Abrir {app}",
				demo: {
					label: "Componentes de Regula en uso",
					metric: "Visitas",
					periods: ["Semana", "Mes", "Año"],
					period: "Periodo",
					goal: "Objetivo cumplido",
					dark: "Tema oscuro",
					stop: "Parar y probar",
					play: "Reproducir",
				},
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
			phrase: "Protejo equipos, cuentas, servidores y datos. Me toca un poco de todo, todos los días.",
			figures: {
				heading: "Las cifras",
				items: [
					{ value: "4.000", label: "Personas en total, 800 de ellas en España." },
					{ value: "3", label: "Países: España, Colombia y Perú." },
					{
						value: "A diario",
						label: "Alertas. Casi todas acaban siendo actividad normal, pero hay que mirarlas una a una.",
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
			triage: {
				heading: "Prueba tú",
				text: "Cinco alertas inventadas, como las de cualquier mañana. Decide cuáles son de verdad.",
				real: "Es real",
				normal: "Es normal",
				verdict: "Qué es la alerta «{alert}»",
				right: "Acertaste",
				wrong: "Fallaste",
				start: "Elige una alerta y decide. Aquí verás por qué.",
				alerts: [
					{
						title: "Inicio de sesión desde otro país",
						detail: "Una cuenta entra desde un país donde nunca ha estado, veinte minutos después de hacerlo desde la oficina.",
						real: true,
						why: "Nadie viaja tan rápido. Dos sitios tan lejos en veinte minutos es una contraseña robada hasta que se demuestre lo contrario.",
					},
					{
						title: "Programa de administración en un servidor",
						detail: "Una herramienta de administración remota se ejecuta en un servidor a media tarde, lanzada por el equipo de sistemas.",
						real: false,
						why: "Es la herramienta de siempre, a la hora de siempre y por quien toca. Se anota y se cierra.",
					},
					{
						title: "Un comando pegado tras visitar una web",
						detail: "Alguien abre la ventana de ejecutar y pega un comando justo después de entrar en una página.",
						real: true,
						why: "Es el truco del CAPTCHA falso: la web pide pegar un comando para «comprobar que eres humano».",
					},
					{
						title: "Un instalador cambia el arranque",
						detail: "El actualizador de un programa conocido, firmado por su fabricante, añade una entrada de inicio.",
						real: false,
						why: "Los actualizadores hacen justo eso. Firmado, conocido y esperado: actividad normal.",
					},
					{
						title: "Cuarenta documentos a un correo externo",
						detail: "Una cuenta envía cuarenta archivos con datos personales a una dirección de fuera en diez minutos.",
						real: true,
						why: "Puede tener explicación, pero tantos datos personales no salen sin preguntar. Se frena el envío y se habla con la persona.",
					},
				],
			},
			log: {
				heading: "Cosas que han pasado",
				text: "Sin detalles y no todas en el mismo sitio. Qué fue y cómo acabó.",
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
				{ title: "Máster de FP en Ciberseguridad en Entornos TI", place: "Universae" },
				{
					title: "Doble titulación en Desarrollo de Aplicaciones Web y Multiplataforma",
					place: "Universae",
				},
				{ title: "CrowdStrike Certified Falcon Responder (CCFR)", place: "" },
				{ title: "Preparando el CISSP", place: "" },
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
