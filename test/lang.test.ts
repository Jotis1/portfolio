import { describe, expect, it } from "vitest";
import { localizedPath, routeFor } from "@/lib/lang";

describe("routeFor", () => {
	it.each([
		["/", { rewrite: "/es", found: true }],
		["/apps", { rewrite: "/es/apps", found: false }],
		["/en", { rewrite: "/en", found: true }],
		["/en/apps", { rewrite: "/en/apps", found: false }],
		["/energy", { rewrite: "/es/energy", found: false }],
		["/es", { redirect: "/" }],
		["/es/apps", { redirect: "/apps" }],
		["/es//evil.com", { redirect: "/evil.com" }],
	])("%s", (path, route) => {
		expect(routeFor(path)).toEqual(route);
	});
});

it("puts the prefix only in English", () => {
	expect(localizedPath("es", "/apps")).toBe("/apps");
	expect(localizedPath("en", "/apps")).toBe("/en/apps");
	expect(localizedPath("en", "/")).toBe("/en");
});
