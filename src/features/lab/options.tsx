import { AppIcon, BrowserFrame, Button, Container } from "@jotis-me/react";
import { ArrowRight } from "@untitledui/icons";
import Image from "next/image";
import { APPS } from "@/data/apps";
import { AppCapture } from "./app-capture";
import {
	AppsSection,
	HeroText,
	headingFont,
	type Mode,
	ModeSwitch,
	Proof,
	ProofSection,
	Rest,
	Skills,
	TEXTS,
} from "./blocks";

interface OptionProps {
	mode: Mode;
	/** The address of the option, without the mode. */
	base: string;
}

const lead = (mode: Mode) => (mode === "dev" ? <AppsSection mode={mode} /> : <ProofSection mode={mode} />);

/** A: the switch is the first thing, over the name. The photo stays and the rest is the same page in two colours. */
export function OptionA({ mode, base }: OptionProps) {
	return (
		<>
			<Container className="flex flex-col-reverse gap-8 pt-8 pb-4 md:flex-row md:items-center md:justify-between lg:gap-16 lg:pt-12">
				<HeroText mode={mode}>
					<ModeSwitch mode={mode} base={base} />
				</HeroText>
				<div className="relative w-28 shrink-0 overflow-hidden rounded-2xl md:w-64 lg:w-72">
					<Image
						src="/images/jotis.jpg"
						alt="Jotis, de pie en un parque, con un jersey claro"
						width={880}
						height={1100}
						sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 112px"
						preload
					/>
				</div>
			</Container>
			<Rest mode={mode} lead={lead(mode)} />
		</>
	);
}

/** B: the product is the first thing. A big recording of an app, or the console in security, in a dark band. */
export function OptionB({ mode, base }: OptionProps) {
	const security = mode === "security";
	return (
		<>
			<div className={security ? "dark-mode bg-primary" : "bg-secondary"}>
				<Container className="grid items-center gap-10 py-10 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-16">
					<HeroText mode={mode}>
						<ModeSwitch mode={mode} base={base} />
					</HeroText>
					{security ? (
						<Proof />
					) : (
						<div data-capture className="min-w-0">
							<BrowserFrame variant="minimal-color" url="regula.jotis.me">
								<AppCapture id="regula" className="aspect-16/10 w-full object-cover" />
							</BrowserFrame>
						</div>
					)}
				</Container>
			</div>
			<Rest
				mode={mode}
				lead={
					security ? undefined : (
						<ul className="grid gap-6 sm:grid-cols-3">
							{APPS.map((app) => (
								<li key={app.id}>
									<a
										href={app.url}
										className="flex items-center gap-3 rounded-xl border border-secondary p-4 text-md font-semibold text-primary outline-none hover:border-primary focus-visible:shadow-focus-ring"
									>
										<AppIcon app={app.id} size={40} label="" />
										<span className="flex flex-col">
											{app.name}
											<span className="text-sm font-normal text-tertiary">
												{app.description.es}
											</span>
										</span>
									</a>
								</li>
							))}
						</ul>
					)
				}
			/>
		</>
	);
}

/** C: two doors. The first screen is the choice itself, and each half already looks like its mode. */
export function OptionC({ mode, base, chosen }: OptionProps & { chosen: boolean }) {
	if (chosen) {
		return (
			<>
				<Container className="flex flex-col items-start gap-8 pt-8 lg:pt-12">
					<HeroText mode={mode}>
						<ModeSwitch mode={mode} base={base} />
					</HeroText>
				</Container>
				<Rest mode={mode} lead={lead(mode)} />
			</>
		);
	}
	const doors = [
		{
			mode: "dev",
			href: `${base}?mode=dev`,
			box: "bg-secondary",
			points: ["Iter, Scaena y Regula", "Frontend, backend y diseño", "Todo con mi propio sistema"],
		},
		{
			mode: "security",
			href: `${base}?mode=security`,
			box: "dark-mode bg-primary",
			points: ["Respuesta a incidentes", "RGPD, NIS2 y ENS", "Desarrollo seguro"],
		},
	] as const;
	return (
		<>
			<Container className="flex flex-col gap-4 pt-8 pb-8 lg:pt-12">
				<h1 className="font-display text-display-md font-semibold text-primary lg:text-display-xl">
					Soy Jotis.
				</h1>
				<p className="text-lg text-tertiary lg:text-xl">Hago dos cosas. Elige por dónde empezar.</p>
			</Container>
			<Container className="grid gap-6 pb-16 md:grid-cols-2 lg:pb-24">
				{doors.map((door) => (
					<section
						key={door.mode}
						aria-labelledby={`door-${door.mode}`}
						className={`flex flex-col items-start gap-6 rounded-2xl border border-secondary p-6 lg:p-10 ${door.box}`}
					>
						<h2
							id={`door-${door.mode}`}
							className={`text-display-sm font-semibold text-primary lg:text-display-md ${headingFont(door.mode)}`}
						>
							{door.mode === "dev" ? "Construyo aplicaciones" : "Protejo sistemas"}
						</h2>
						<ul
							className={`flex flex-col gap-2 text-lg text-tertiary ${door.mode === "security" ? "font-mono text-md" : ""}`}
						>
							{door.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
						<Button
							size="xl"
							hierarchy={door.mode === "dev" ? "primary" : "secondary"}
							iconTrailing={ArrowRight}
							href={door.href}
						>
							{TEXTS[door.mode].name}
						</Button>
					</section>
				))}
			</Container>
			<div className="bg-secondary">
				<Container className="py-16 lg:py-24">
					<Skills mode="dev" />
				</Container>
			</div>
		</>
	);
}
