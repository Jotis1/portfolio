import { expect, it } from "vitest";
import { JOBS } from "@/data/jobs";
import { PROJECTS } from "@/data/projects";
import { formatPeriod, yearOf, yearsSince } from "@/lib/dates";

it("has the current job first, and only one", () => {
	expect(JOBS[0].to).toBeUndefined();
	expect(JOBS.filter((job) => !job.to)).toHaveLength(1);
});

it("writes every job and project in both languages", () => {
	for (const item of [...JOBS, ...PROJECTS]) {
		expect(item.description.es).not.toBe("");
		expect(item.description.en).not.toBe("");
	}
});

it("counts whole years since a month", () => {
	expect(yearsSince("2023-09", new Date("2026-08-31T12:00:00Z"))).toBe(2);
	expect(yearsSince("2023-09", new Date("2026-09-01T00:00:00Z"))).toBe(3);
	expect(yearsSince("2030-01", new Date("2026-09-01T00:00:00Z"))).toBe(0);
	expect(yearOf("2024-09")).toBe("2024");
});

it("writes the months in each language", () => {
	const period = { from: "2023-09", to: "2024-09" } as const;
	expect(formatPeriod(period, "es", "")).toBe("septiembre de 2023 - septiembre de 2024");
	expect(formatPeriod(period, "en", "")).toBe("September 2023 - September 2024");
});
