import type { NextConfig } from "next";

const config: NextConfig = {
	poweredByHeader: false,
	// Barrel files: each page takes only what it uses (PRF-002)
	experimental: { optimizePackageImports: ["@jotis-me/react", "@untitledui/icons"] },
	async headers() {
		return [
			{
				source: "/(.*)",
				// The CSP carries a nonce per request, so it goes in `src/proxy.ts`
				headers: [
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload",
					},
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
				],
			},
		];
	},
};

export default config;
