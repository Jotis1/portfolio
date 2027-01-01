import { expect, it } from "vitest";
import { APPS } from "@/data/apps";
import { faceOf } from "@/data/faces";
import { ICONS } from "@/data/icons";
import { JOBS } from "@/data/jobs";
import { en } from "@/data/messages/en";
import { es } from "@/data/messages/es";
import { ALERT_STATES, CHATTERS } from "@/data/samples";
import stamps from "@/data/share-stamps.json";
import { fill } from "@/lib/messages";
import { shareStamps } from "../scripts/capture-share";

it("has the current job first, and only one", () => {
	expect(JOBS[0].to).toBeUndefined();
	expect(JOBS.filter((job) => !job.to)).toHaveLength(1);
});

it("shows development unless the address asks for security", () => {
	expect(faceOf(undefined)).toBe("dev");
	expect(faceOf("otra")).toBe("dev");
	expect(faceOf(["security"])).toBe("dev");
	expect(faceOf("security")).toBe("security");
});

it("has a name and a sentence for every app, in both languages", () => {
	for (const app of APPS)
		for (const texts of [es, en]) {
			expect(texts.home.dev.apps[app.id].name).not.toBe("");
			expect(texts.home.dev.apps[app.id].text).not.toBe("");
		}
});

it("says the same number of things in both languages", () => {
	const count = (t: typeof es) => [
		t.home.security.areas.items.length,
		t.home.security.log.items.length,
		t.home.dev.how.items.length,
		t.home.education.items.length,
	];
	expect(count(en)).toEqual(count(es));
});

it("has an icon, a state or a name for each thing of the lists that go in pairs", () => {
	expect(ICONS.jobs).toHaveLength(JOBS.length);
	for (const { home } of [es, en]) {
		expect(ICONS.how).toHaveLength(home.dev.how.items.length);
		expect(ICONS.reach).toHaveLength(home.security.reach.items.length);
		expect(ICONS.areas).toHaveLength(home.security.areas.items.length);
		expect(ICONS.education).toHaveLength(home.education.items.length);
		expect(ALERT_STATES).toHaveLength(home.security.day.inbox.rows.length);
		expect(CHATTERS).toHaveLength(home.dev.apps.chat.length);
	}
});

it("has a share image of the current first screen", () => {
	expect(stamps, "The first screen changed: run scripts/capture-share.ts").toEqual(shareStamps());
});

it("puts each value in its place of a message", () => {
	expect(fill("De {from} a {to}", { from: "2023", to: "2024" })).toBe("De 2023 a 2024");
	expect(fill("Desde {year}", {})).toBe("Desde {year}");
});
