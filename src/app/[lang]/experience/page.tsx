import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { JOBS } from "@/data/jobs";
import { formatPeriod } from "@/lib/dates";
import { messagesFor } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { type LangParams, pageLang } from "@/lib/page-lang";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
	const lang = await pageLang(params);
	const t = messagesFor(lang).experience;
	return pageMetadata(lang, "/experience", t.title, t.description);
}

export default async function Page({ params }: LangParams) {
	const lang = await pageLang(params);
	const t = messagesFor(lang).experience;
	return (
		<PageShell lang={lang} path="/experience">
			<PageIntro heading={t.heading} text={t.intro}>
				<ol className="flex flex-col gap-12">
					{JOBS.map((job) => (
						<li key={job.from} className="grid gap-2 md:grid-cols-[1fr_2fr] md:gap-8">
							<p className="text-md text-tertiary">{formatPeriod(job, lang, t.present)}</p>
							<div className="flex flex-col gap-2">
								<h2 className="text-pretty text-xl font-semibold text-primary">
									{job.role[lang]}
								</h2>
								<p className="text-md font-medium text-secondary">{job.company}</p>
								<p className="max-w-paragraph text-pretty text-md text-tertiary">
									{job.description[lang]}
								</p>
							</div>
						</li>
					))}
				</ol>
			</PageIntro>
		</PageShell>
	);
}
