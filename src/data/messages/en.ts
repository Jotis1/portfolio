import type { Messages } from "./es";

export const en: Messages = {
	language: { label: "Español", name: "Leer esta página en español" },
	theme: { label: "Change theme", system: "System", light: "Light", dark: "Dark" },
	contact: { email: "Email", github: "GitHub profile", linkedin: "LinkedIn profile" },
	home: {
		title: "Jotis - development and cybersecurity",
		description:
			"I'm Jotis. I have been programming since I was fifteen and now I also work in cybersecurity. Both are here.",
		heading: "I'm Jotis",
		intro: "I have been programming since I was fifteen and now I also work in cybersecurity. Both are here.",
		faces: { label: "What you want to see", dev: "Development", security: "Cybersecurity" },
		tools: "What I use",
		dev: {
			phrase: "I build web apps from start to finish: the design, the code and where they run.",
			apps: {
				heading: "What I have made",
				screenshot: "The home page of {app}",
				visit: "Open {app}",
				demo: {
					label: "Regula components in use",
					metric: "Visits",
					periods: ["Week", "Month", "Year"],
					period: "Period",
					goal: "Goal reached",
					dark: "Dark theme",
					stop: "Stop and try it",
					play: "Play",
				},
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
			phrase: "I protect devices, accounts, servers and data. A bit of everything, every day.",
			figures: {
				heading: "The figures",
				items: [
					{ value: "4,000", label: "People in total, 800 of them in Spain." },
					{ value: "3", label: "Countries: Spain, Colombia and Peru." },
					{
						value: "Daily",
						label: "Alerts. Nearly all turn out to be normal activity, but each one has to be looked at.",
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
			triage: {
				heading: "Your turn",
				text: "Five made-up alerts, like those of any morning. Decide which ones are real.",
				real: "It is real",
				normal: "It is normal",
				verdict: "What the alert “{alert}” is",
				right: "Correct",
				wrong: "Wrong",
				start: "Pick an alert and decide. The reason will show here.",
				alerts: [
					{
						title: "Sign-in from another country",
						detail: "An account signs in from a country it has never been in, twenty minutes after doing so from the office.",
						real: true,
						why: "Nobody travels that fast. Two places that far apart in twenty minutes is a stolen password until proven otherwise.",
					},
					{
						title: "Admin program on a server",
						detail: "A remote administration tool runs on a server mid-afternoon, started by the systems team.",
						real: false,
						why: "It is the usual tool, at the usual time, run by the right people. It is noted and closed.",
					},
					{
						title: "A command pasted after visiting a site",
						detail: "Someone opens the run window and pastes a command right after entering a page.",
						real: true,
						why: "It is the fake CAPTCHA trick: the site asks you to paste a command to “check you are human”.",
					},
					{
						title: "An installer changes the start-up",
						detail: "The updater of a well-known program, signed by its maker, adds a start-up entry.",
						real: false,
						why: "Updaters do exactly that. Signed, known and expected: normal activity.",
					},
					{
						title: "Forty documents to an outside address",
						detail: "An account sends forty files with personal data to an outside address in ten minutes.",
						real: true,
						why: "There may be an explanation, but that much personal data does not leave without a question. The sending is stopped and the person is asked.",
					},
				],
			},
			log: {
				heading: "Things that have happened",
				text: "No details, and not all in the same place. What it was and how it ended.",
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
				},
				{
					title: "Double qualification in Web and Multiplatform Application Development",
					place: "Universae",
				},
				{ title: "CrowdStrike Certified Falcon Responder (CCFR)", place: "" },
				{ title: "Preparing for the CISSP", place: "" },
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
