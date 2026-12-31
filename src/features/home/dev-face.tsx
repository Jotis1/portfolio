import { AppIcon, Button, LaptopMockup, LinkCard, StreamScene, Terminal } from "@jotis-me/react";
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

/** An app that takes a whole row: what it is on one side and the app itself, in use, on the other (CPS-005). */
function Featured({ app, texts, children }: { app: App; texts: Texts; children: React.ReactNode }) {
	return (
		<article className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
			<div className="flex flex-col items-start gap-3">
				<h3 className="font-display text-display-xs font-semibold text-primary">
					<AppName app={app} texts={texts} />
				</h3>
				<p className="text-pretty text-lg text-tertiary">{texts.apps[app.id].text}</p>
				{app.href && (
					<Button hierarchy="link-color" size="lg" href={app.href}>
						{fill(texts.apps.visit, { app: texts.apps[app.id].name })}
					</Button>
				)}
			</div>
			{children}
		</article>
	);
}

/** The development side: the apps first, each one shown as what it is. */
export function DevFace({ texts }: { texts: Texts }) {
	const by = (shown: App["shown"]) => APPS.filter((app) => app.shown === shown);
	const [regula] = by("live");
	const [mandatum] = by("terminal");
	return (
		<>
			<Section heading={texts.apps.heading}>
				<div className="flex flex-col gap-12 pt-4">
					{regula && (
						<Featured app={regula} texts={texts}>
							<RegulaLive texts={texts.apps.demo} />
						</Featured>
					)}
					<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{APPS.filter((app) => app.shown === "capture" || app.shown === "scene").map((app) => (
							<LinkCard
								key={app.id}
								as="li"
								href={app.href ?? ""}
								title={<AppName app={app} texts={texts} />}
								description={texts.apps[app.id].text}
								preview={
									app.shown === "scene" ? (
										// A stream is always dark (CMP-010)
										<div className="dark-mode flex aspect-[4/3] items-center bg-secondary px-4">
											<StreamScene
												type="offline"
												headingLevel={4}
												channel="jotis_1"
												handle="twitch.tv/jotis_1"
												className="w-full overflow-hidden rounded-md"
											/>
										</div>
									) : (
										<div className="flex aspect-[4/3] items-center bg-secondary px-4">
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
									)
								}
							/>
						))}
					</ul>
					{mandatum && (
						<Featured app={mandatum} texts={texts}>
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
						</Featured>
					)}
				</div>
			</Section>
			<Section heading={texts.how.heading}>
				<TitledList items={texts.how.items} columns={2} />
			</Section>
		</>
	);
}
