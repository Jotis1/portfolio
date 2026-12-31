import {
	AppIcon,
	Button,
	ChatBox,
	type ChatMessage,
	Container,
	LaptopMockup,
	LinkCard,
	StreamScene,
	Terminal,
} from "@jotis-me/react";
import { APPS, type App } from "@/data/apps";
import type { Messages } from "@/data/messages/es";
import { fill } from "@/lib/messages";
import { RegulaLive } from "./regula-live";
import { Section, TitledList } from "./section";

type Texts = Messages["home"]["dev"];

/** The name of an app, with its icon in front if it has one. */
function AppName({ app, texts }: { app: App; texts: Texts }) {
	return (
		<span className="flex items-center gap-2">
			{app.icon && <AppIcon app={app.icon} size={24} label="" />}
			{texts.apps[app.id].name}
		</span>
	);
}

/** What an app is, and its link, above the app itself in use. */
function AppIntro({ app, texts, as: Heading }: { app: App; texts: Texts; as: "h2" | "h3" }) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
			<div className="flex max-w-paragraph flex-col gap-2">
				<Heading className="font-display text-display-xs font-semibold text-primary">
					<AppName app={app} texts={texts} />
				</Heading>
				<p className="text-pretty text-lg text-tertiary">{texts.apps[app.id].text}</p>
			</div>
			{app.href && (
				<Button hierarchy="link-color" size="lg" href={app.href}>
					{fill(texts.apps.visit, { app: texts.apps[app.id].name })}
				</Button>
			)}
		</div>
	);
}

/** Who says each line of the chat: made-up names, one per message of the catalogue. */
const CHATTERS: readonly Pick<ChatMessage, "user" | "tone" | "badges">[] = [
	{ user: "TioBigotes", tone: "sky", badges: ["mod"] },
	{ user: "lucia_pixel", tone: "pink", badges: ["sub"] },
	{ user: "marmota_77", tone: "emerald" },
	{ user: "lucia_pixel", tone: "pink", badges: ["sub"] },
	{ user: "TioBigotes", tone: "sky", badges: ["mod"] },
	{ user: "nora_kb", tone: "orange" },
	{ user: "marmota_77", tone: "emerald" },
];

/** Scaena in a band of its own: a stream is always dark (CMP-010), and so is its place on the page. */
function Stage({ app, texts }: { app: App; texts: Texts }) {
	return (
		<section className="dark-mode my-10 bg-primary text-primary">
			<Container className="flex flex-col gap-8 py-16">
				<AppIntro app={app} texts={texts} as="h2" />
				{/* A sample of what goes on screen: nothing to read or press for whoever does not see it */}
				<div aria-hidden inert className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
					<div className="self-start overflow-hidden rounded-2xl border border-secondary">
						<StreamScene
							type="starting"
							headingLevel={3}
							channel="jotis_1"
							handle="twitch.tv/jotis_1"
						/>
					</div>
					<div className="relative min-h-90">
						<div className="absolute inset-0">
							<ChatBox
								size="sm"
								width="100%"
								height="100%"
								announce={false}
								messages={CHATTERS.map((chatter, id) => ({
									...chatter,
									id,
									text: texts.apps.chat[id] ?? "",
								}))}
							/>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}

/** The development side: the apps first, each one shown as what it is. */
export function DevFace({ texts }: { texts: Texts }) {
	const one = (shown: App["shown"]) => APPS.find((app) => app.shown === shown);
	const regula = one("live");
	const scaena = one("scene");
	const mandatum = one("terminal");
	return (
		<>
			<Section heading={texts.apps.heading}>
				<div className="flex flex-col gap-16 pt-4">
					{regula && (
						<article className="flex flex-col gap-6">
							<AppIntro app={regula} texts={texts} as="h3" />
							<RegulaLive texts={texts.apps.demo} />
						</article>
					)}
					<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{APPS.filter((app) => app.shown === "capture").map((app) => (
							<LinkCard
								key={app.id}
								as="li"
								href={app.href ?? ""}
								title={
									// The card leaves 2 px between the name and the text: too close with an icon
									<span className="block pb-1.5">
										<AppName app={app} texts={texts} />
									</span>
								}
								description={texts.apps[app.id].text}
								preview={
									<div className="bg-secondary px-8 pt-8 pb-6">
										<LaptopMockup
											shadow={false}
											loading="lazy"
											src={`/images/apps/${app.id}-light.jpg`}
											srcDark={`/images/apps/${app.id}-dark.jpg`}
											alt={fill(texts.apps.screenshot, {
												app: texts.apps[app.id].name,
											})}
										/>
									</div>
								}
							/>
						))}
					</ul>
					{mandatum && (
						<article className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
							<AppIntro app={mandatum} texts={texts} as="h3" />
							{/* The game is in Spanish, whatever the language of the page */}
							<div lang="es">
								<Terminal
									title={texts.apps.session}
									lines={[
										{ command: "/look" },
										{
											output: "Estás en tu casa, en la Calle del Prado.\nLa cocina con el hule, el sofá de siempre y el reloj de pared que va cinco minutos adelantado.",
										},
										{ command: "/go plaza mayor" },
										{
											output: "Sales hacia la Plaza Mayor.\nEstás en la Plaza Mayor, en Valdecañas.\nNo hay ni una nube en el cielo.",
										},
										{ command: "/talk hombre" },
										{ warning: "No ves a nadie llamado hombre por aquí." },
									]}
								/>
							</div>
						</article>
					)}
				</div>
			</Section>
			{scaena && <Stage app={scaena} texts={texts} />}
			<Section heading={texts.how.heading}>
				<TitledList items={texts.how.items} columns={2} />
			</Section>
		</>
	);
}
