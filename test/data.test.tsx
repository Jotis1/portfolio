import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { AppList } from "@/components/app-list";
import type { App } from "@/data/apps";
import { JOBS } from "@/data/jobs";
import { formatPeriod } from "@/lib/dates";

const app = { id: "iter", name: "Iter", description: { es: "Prueba", en: "Test" } } as const;
const render = (apps: App[]) => renderToStaticMarkup(<AppList lang="es" apps={apps} />);

it("says that an app is private before opening it", () => {
	const html = render([{ ...app, status: "private", url: "https://iter.jotis.me" }]);
	expect(html).toContain("Acceso privado");
	expect(html).toContain('href="https://iter.jotis.me"');
});

it("shows an app in development without a link", () => {
	const html = render([{ ...app, status: "building" }]);
	expect(html).toContain("En desarrollo");
	expect(html).not.toContain("<a ");
});

it("lists the jobs from newest to oldest, the current one first", () => {
	expect(JOBS[0].to).toBeUndefined();
	const starts = JOBS.map((job) => job.from);
	expect(starts).toEqual([...starts].sort().reverse());
});

it("writes the months in each language", () => {
	const period = { from: "2023-09", to: "2024-09" } as const;
	expect(formatPeriod(period, "es", "")).toBe("septiembre de 2023 - septiembre de 2024");
	expect(formatPeriod(period, "en", "")).toBe("September 2023 - September 2024");
	expect(formatPeriod({ from: "2024-09" }, "es", "actualidad")).toBe("septiembre de 2024 - actualidad");
});
