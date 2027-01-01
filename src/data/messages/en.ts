import type { Messages } from "./es";

export const en: Messages = {
	language: { label: "Español", name: "Leer esta página en español" },
	theme: { label: "Change theme", system: "System", light: "Light", dark: "Dark" },
	contact: { email: "Email", write: "Email me" },
	home: {
		title: "Jotis - development and cybersecurity",
		description:
			"I'm Jotis. I have been programming since I was fifteen and now I also work in cybersecurity. Both are here.",
		heading: "I'm Jotis.",
		claim: "I build apps and stop attacks.",
		chat: {
			you: "You",
			sample: "A made-up conversation. If you write to me, I am the one who answers.",
			dev: [
				"I need to read a Markdown file without uploading it anywhere.",
				"I made Ornatus for that. Drop the file and it never leaves your browser.",
				"What if the thing I need does not exist?",
				"Then I make it. Sometimes before anyone asks.",
			],
			security: [
				"I got this link. Can I trust it?",
				"Don't open it. I'll check it.",
				"I think I already clicked...",
				"No panic. I'll close your sessions and we'll change the password. You did well to tell me.",
			],
		},
		intro: "I have been programming since I was fifteen and now I also work in cybersecurity. Both are here.",
		faces: { label: "What you want to see", dev: "Development", security: "Cybersecurity" },
		tools: "What I use",
		dev: {
			apps: {
				heading: "What I have made",
				screenshot: "The home page of {app}",
				visit: "Open {app}",
				demo: {
					title: "Website visits",
					stop: "Pause",
					play: "Play",
					sample: "The figures are made up.",
					period: "Period",
					periods: ["Week", "Month", "Year"],
					points: [
						["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
						["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
						["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
					],
					visits: "Visits",
					visitors: "Visitors",
					time: "Average time",
					bounce: "Bounce rate",
					evolution: "How visits are going",
					series: ["This period", "The one before"],
					source: "Where they come from",
					devices: ["Phone", "Desktop", "Tablet"],
				},
				chat: [
					"Hi. Story or horror today?",
					"Horror. With the lights off.",
					"Last time the scream came before the game's.",
					"And the cats, sound asleep.",
					"The only professionals in that house.",
					"First time I get here before it starts.",
					"Get comfortable, “almost there” takes a while.",
				],
				session: "A game of Mandatum",
				regula: {
					name: "Regula",
					text: "My design system: rules, styles and components in React and Astro. My apps are built on it.",
				},
				iter: {
					name: "Iter",
					text: "An app to study by doing, not by rereading: short lessons with activities.",
				},
				scaena: {
					name: "Scaena",
					text: "The site of my Twitch channel and the tools for its streams: what shows on screen and the studio where it is set up.",
				},
				ornatus: {
					name: "Ornatus",
					text: "A private Markdown reader: drop a file and read it nicely laid out. Nothing is saved or leaves the browser.",
				},
				licences: {
					name: "Licences for a sports federation",
					text: "Application, payment, licence as a PDF and a management panel. Client work, in production.",
				},
				mandatum: {
					name: "Mandatum",
					text: "Life in a Spanish village, played by typing commands in a browser terminal. In development.",
				},
			},
			how: {
				heading: "How I work",
				items: [
					{
						title: "Design before code",
						text: "First how it looks and how it is used. Then the code.",
					},
					{
						title: "One shared system",
						text: "My apps share components, rules and brand. I fix a piece once and it works for all of them.",
					},
					{
						title: "Fast to load, usable by anyone",
						text: "Weight measured on every change and accessibility checked on every page.",
					},
					{
						title: "Everything written before it is done",
						text: "Every change starts with a proposal and with rules a machine checks.",
					},
				],
			},
		},
		security: {
			figures: {
				heading: "The figures",
				items: [
					{
						value: "4,000",
						label: "People in total, 800 of them in Spain.",
						share: { value: 20, label: "Share of Spain" },
						tags: [],
					},
					{
						value: "3",
						label: "Countries I work with.",
						tags: ["Spain", "Colombia", "Peru"],
					},
					{
						value: "Daily",
						label: "Alerts. Nearly all turn out to be normal activity, but each one has to be looked at.",
						tags: ["Devices", "Accounts", "Email", "Network"],
					},
				],
			},
			reach: {
				heading: "How far I go",
				text: "An alert does not care about borders, so neither does the investigation.",
				items: [
					{ title: "Spain", text: "I handle it from start to finish, with the technicians." },
					{
						title: "Other countries",
						text: "I nearly always investigate. Then I tell their team what happened and what has to be done, and they apply it.",
					},
					{
						title: "What we share",
						text: "It works the same in the services we all use: I look at the alert wherever it comes from.",
					},
				],
			},
			day: {
				heading: "An ordinary day",
				inbox: {
					title: "Today's inbox",
					sample: "The alerts are made up.",
					columns: ["Alert", "Where", "Status"],
					states: { normal: "Normal activity", blocked: "Blocked", review: "In review" },
					rows: [
						["Sign-in at an odd hour", "Accounts"],
						["Attachment with macros", "Email"],
						["Many password attempts", "Accounts"],
						["Remote access program", "Devices"],
						["Link to a brand new website", "Email"],
						["Port scan", "Network"],
					],
				},
				items: [
					"I review the alerts from devices, accounts, email and network, and decide which ones are real.",
					"I deal with what comes in: “I got this link”, “can I use this program?”, “can I trust this?”.",
					"I close what can be closed and write down what cannot.",
				],
			},
			areas: {
				heading: "What I work on",
				items: [
					{
						title: "Detection and response",
						text: "I review alerts, investigate incidents and cut off whatever is needed. What is certain is contained on its own. What is doubtful is reviewed by a person.",
					},
					{
						title: "Hardening systems",
						text: "Servers, firewalls, email and exposed services. Fewer open doors, and better closed.",
					},
					{
						title: "Vulnerabilities and penetration tests",
						text: "Scans, patching by priority and an internal testing programme with reports that compare between cycles.",
					},
					{
						title: "Identity and access",
						text: "Who gets in, to what and how they prove it. People from outside too.",
					},
					{
						title: "Data protection",
						text: "Leak prevention, anonymisation and a way to share confidential information that is not an attachment.",
					},
					{
						title: "Compliance",
						text: "Evidence for ISO 27001 and ENS audits, security questionnaires and a risk management platform on trial.",
					},
					{
						title: "Automation",
						text: "My own tools to sort alerts, automatic responses for what repeats and dashboards to see how everything is.",
					},
					{
						title: "Planning and rules",
						text: "What is protected first, what it costs and which software can be used. All documented.",
					},
					{
						title: "Warnings to staff",
						text: "I explain the scams going around so that nobody needs to be technical to understand them.",
					},
				],
			},
			log: {
				heading: "Things that have happened",
				text: "No details, and not all in the same place. What it was and how it ended.",
				more: "See the other {count}",
				items: [
					{
						what: "An email account compromised by phishing.",
						end: "Investigated, scoped and with the access cut off.",
					},
					{
						what: "A critical vulnerability already being exploited on the internet.",
						end: "Service stopped, reviewed and migrated.",
					},
					{
						what: "Another critical vulnerability, just published.",
						end: "Servers reviewed, and what was not in use switched off.",
					},
					{
						what: "Attempts to guess passwords against an exposed service.",
						end: "No access, door closed.",
					},
					{
						what: "Attempts to get in through a remote access program.",
						end: "None succeeded, source blocked.",
					},
					{ what: "A targeted email posing as a well-known company.", end: "Domain blocked." },
					{
						what: "Sites that imitate public bodies and well-known services.",
						end: "Blocked, with detection rules of my own.",
					},
					{ what: "Fake pages that ask you to run a command.", end: "Staff warned." },
					{ what: "An unwanted program that reinstalled itself.", end: "Removed." },
					{
						what: "An account that kept disabling itself.",
						end: "It was not an attack, it was the synchronisation.",
					},
					{ what: "Email down after a DNS migration.", end: "Back within hours." },
				],
			},
		},
		experience: { heading: "Experience", since: "Since {year}", range: "From {from} to {to}" },
		education: {
			heading: "Education",
			items: [
				{
					title: "Vocational master's degree in Cybersecurity in IT Environments",
					place: "Universae",
					detail: "Vocational training",
				},
				{
					title: "Double qualification in Web and Multiplatform Application Development",
					place: "Universae",
					detail: "Vocational training",
				},
				{
					title: "CrowdStrike Certified Falcon Responder (CCFR)",
					place: "CrowdStrike",
					detail: "Certification",
				},
				{
					title: "Certified Information Systems Security Professional (CISSP)",
					place: "ISC2",
					detail: "In preparation",
				},
			],
		},
		about: {
			heading: "About me",
			text: [
				"My name is Juan Manuel, but I prefer to be called Jotis. I started out making Discord bots for large servers. Then came websites, apps and, later, security.",
				"If something can be done better, I look for a way. Sometimes I overdo it and improve it before finishing it. My design system came from there: I got tired of rebuilding the same one every time.",
				"Outside work I stream, nearly always story games. Horror ones too, although I have a bad time. I have servers of my own where I set things up and break them, and two cats who only do the second.",
			],
			photo: "Jotis standing in a park, wearing a light jumper",
		},
	},
	notFound: {
		title: "This page doesn't exist",
		description: "The address may be misspelt, or the page may have been removed.",
		action: "Go to the home page",
	},
};
