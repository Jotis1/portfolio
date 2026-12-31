/** The policy of a page whose scripts carry `nonce` (SEC-012). React needs `unsafe-eval` in development only. */
export function contentSecurityPolicy(nonce: string, dev = process.env.NODE_ENV === "development"): string {
	const directives = [
		"default-src 'self'",
		`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
		// Regula and next/image set `style` attributes; SEC-012 only closes scripts
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob:",
		"font-src 'self'",
		"connect-src 'self'",
		"object-src 'none'",
		"base-uri 'none'",
		"form-action 'none'",
		"frame-ancestors 'none'",
	];
	if (!dev) directives.push("upgrade-insecure-requests");
	return directives.join("; ");
}

/** A fresh nonce: 128 random bits in base64. */
export function newNonce(): string {
	return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
}
