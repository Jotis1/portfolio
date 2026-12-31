import { AppIcon, Badge, Card, LinkCard } from "@jotis-me/react";
import { APPS, type App } from "@/data/apps";
import type { Lang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { AppPreview } from "./app-preview";

const STATUS_COLOR = { open: "success", private: "gray", building: "warning" } as const;

interface AppListProps {
	lang: Lang;
	/** The status of every app, or only of those that are not open to everyone. */
	showOpen?: boolean;
	apps?: readonly App[];
}

/** The apps of the hub. The whole card opens the app; one in development has nowhere to go and is not a link. */
export function AppList({ lang, showOpen = false, apps = APPS }: AppListProps) {
	const { status } = messagesFor(lang).apps;
	return (
		<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{apps.map((app) => {
				const title = (
					<span className="mb-2 flex items-center gap-3">
						<AppIcon app={app.id} size={32} label="" />
						{app.name}
						{(showOpen || app.status !== "open") && (
							<Badge size="sm" color={STATUS_COLOR[app.status]}>
								{status[app.status]}
							</Badge>
						)}
					</span>
				);
				const preview = <AppPreview id={app.id} lang={lang} />;
				if (app.url) {
					return (
						<LinkCard
							key={app.id}
							as="li"
							href={app.url}
							title={title}
							description={app.description[lang]}
							preview={preview}
						/>
					);
				}
				return (
					<Card key={app.id} as="li" className="flex flex-col gap-2">
						<span className="text-md font-semibold text-primary">{title}</span>
						<p className="text-sm text-tertiary">{app.description[lang]}</p>
					</Card>
				);
			})}
		</ul>
	);
}
