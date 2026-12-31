import { Button, CodeSnippet, Message, ProgressSteps, Terminal } from "@jotis-me/react";
import { ArrowDown, ArrowRight } from "@untitledui/icons";
import type { ReactNode } from "react";
import { JOBS } from "@/data/jobs";
import { formatMonth } from "@/lib/dates";
import { type Lang, localizedPath } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { BrandPicker } from "./brand-picker";
import { Quiz } from "./quiz";

const HANDLEBARS = `<h1>{{name}}</h1>
<ul>
  {{#each bots}}
    <li>{{this}}</li>
  {{/each}}
</ul>`;

const REACT = `<h1>{name}</h1>
<ul>
  {bots.map((bot) => (
    <li key={bot}>{bot}</li>
  ))}
</ul>`;

interface ChapterProps {
	id: string;
	texts: { when: string; heading: string; text: string };
	/** What came out of that time, shown and not described (CPS-005). */
	children: ReactNode;
	action?: ReactNode;
}

function Chapter({ id, texts, children, action }: ChapterProps) {
	return (
		<li className="relative border-l border-primary pb-20 pl-6 last:pb-0 md:pl-12 lg:pb-32">
			<span
				aria-hidden="true"
				className="absolute top-2 -left-1.5 size-3 rounded-full bg-brand-solid"
			/>
			<section aria-labelledby={id} className="grid gap-8 lg:grid-cols-2 lg:gap-16">
				<div className="flex flex-col items-start gap-4">
					<p className="text-lg font-semibold text-tertiary">{texts.when}</p>
					<h2
						id={id}
						className="text-balance font-display text-display-sm font-semibold text-primary lg:text-display-md"
					>
						{texts.heading}
					</h2>
					<p className="max-w-paragraph text-pretty text-lg text-tertiary">{texts.text}</p>
					{action}
				</div>
				<div className="min-w-0 self-center">{children}</div>
			</section>
		</li>
	);
}

/** How Jotis got here, in order. Each chapter shows a piece of that time. */
export function Story({ lang }: { lang: Lang }) {
	const { bots, web, servers, work, slice, quiz, regula, seeExperience } = messagesFor(lang).home;
	const [current, first] = JOBS;
	return (
		<ol>
			<Chapter id="bots" texts={bots}>
				<div className="flex flex-col gap-6 rounded-2xl border border-secondary bg-secondary p-6 lg:p-8">
					<Message author="trillian">{bots.chat.ask}</Message>
					<Message author="Bot">{bots.chat.answer}</Message>
					<Message author="arthur">{bots.chat.reply}</Message>
				</div>
			</Chapter>
			<Chapter id="web" texts={web}>
				<CodeSnippet
					tabs={[
						{ label: web.before, code: HANDLEBARS, language: "html" },
						{ label: web.after, code: REACT, language: "tsx" },
					]}
				/>
			</Chapter>
			<Chapter id="servers" texts={servers}>
				<Terminal
					title={servers.terminal.title}
					lines={[
						{ command: "ssh jotis@server" },
						{ task: servers.terminal.panel, state: "done" },
						{ task: servers.terminal.git, state: "done" },
						{ task: servers.terminal.deploy, state: "done" },
						{ warning: servers.terminal.warning },
					]}
				/>
			</Chapter>
			<Chapter
				id="work"
				texts={work}
				action={
					<Button
						hierarchy="link-color"
						size="lg"
						iconTrailing={ArrowRight}
						href={localizedPath(lang, "/experience")}
					>
						{seeExperience}
					</Button>
				}
			>
				<ProgressSteps
					aria-label={work.steps.label}
					orientation="vertical"
					current={2}
					steps={[
						{ title: first.role[lang], description: formatMonth(first.from, lang) },
						{ title: work.steps.security, description: work.steps.securityText },
						{ title: current.role[lang], description: formatMonth(current.from, lang) },
					]}
				/>
			</Chapter>
			<Chapter id="slice" texts={slice}>
				<dl className="flex flex-col gap-4 rounded-2xl border border-secondary bg-secondary p-6 lg:p-8">
					<div>
						<dt className="text-sm text-tertiary">{slice.link.seen}</dt>
						<dd className="font-mono text-md text-primary">short.example/{slice.link.slug}</dd>
					</div>
					<ArrowDown aria-hidden="true" className="size-5 text-fg-quaternary" />
					<div>
						<dt className="text-sm text-tertiary">{slice.link.real}</dt>
						<dd className="break-words font-mono text-md text-error-primary">
							{slice.link.target}
						</dd>
					</div>
				</dl>
			</Chapter>
			<Chapter id="quiz" texts={quiz}>
				<Quiz texts={quiz.sample} />
			</Chapter>
			<Chapter id="regula" texts={regula}>
				<BrandPicker texts={regula.picker} />
			</Chapter>
		</ol>
	);
}
