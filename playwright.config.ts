import { defineConfig, devices } from "@playwright/test";

const PORT = 3217;

export default defineConfig({
	testDir: "e2e",
	fullyParallel: true,
	// Without retries a flaky test fails instead of passing in silence (TST-004)
	retries: 0,
	use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
	projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
	webServer: {
		command: `bun run build && bun run start -p ${PORT}`,
		url: `http://localhost:${PORT}`,
		reuseExistingServer: !process.env.CI,
		timeout: 180_000,
	},
});
