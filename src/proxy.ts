import { type NextRequest, NextResponse } from "next/server";
import { contentSecurityPolicy, newNonce } from "@/lib/csp";
import { routeFor } from "@/lib/lang";

/** Every page goes through here: it gets its language from the address and its CSP with a nonce. */
export function proxy(request: NextRequest) {
	const route = routeFor(request.nextUrl.pathname);
	const url = request.nextUrl.clone();
	if ("redirect" in route) {
		url.pathname = route.redirect;
		return NextResponse.redirect(url, 308);
	}

	const nonce = newNonce();
	const csp = contentSecurityPolicy(nonce);
	// Next reads the nonce from the CSP of the request, and the layout from `x-nonce`
	const headers = new Headers(request.headers);
	headers.set("Content-Security-Policy", csp);
	headers.set("x-nonce", nonce);
	url.pathname = route.rewrite;
	const response = NextResponse.rewrite(url, {
		request: { headers },
		status: route.found ? 200 : 404,
	});
	response.headers.set("Content-Security-Policy", csp);
	return response;
}

export const config = {
	matcher: "/((?!_next/|images/|icon.svg$|robots.txt$|sitemap.xml$|opengraph-image).*)",
};
