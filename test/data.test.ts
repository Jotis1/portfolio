import { expect, it } from "vitest";
import { APPS } from "@/data/apps";
import { faceOf } from "@/data/faces";
import { JOBS } from "@/data/jobs";
import { en } from "@/data/messages/en";
import { es } from "@/data/messages/es";
import { fill } from "@/lib/messages";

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

it("puts each value in its place of a message", () => {
	expect(fill("De {from} a {to}", { from: "2023", to: "2024" })).toBe("De 2023 a 2024");
	expect(fill("Desde {year}", {})).toBe("Desde {year}");
});
