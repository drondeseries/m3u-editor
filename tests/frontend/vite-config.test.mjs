import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = new URL("../../", import.meta.url);

test("Vite entry points exist and have a build script", async () => {
	const config = await readFile(new URL("vite.config.js", root), "utf8");
	const packageJson = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
	const entryPaths = [...config.matchAll(/input:\s*\[([^\]]+)\]/g)]
		.flatMap(([, entries]) => [...entries.matchAll(/["']([^"']+)["']/g)].map(([, entry]) => entry));
	assert.ok(entryPaths.length > 0, "Vite should declare at least one entry point");
	for (const entry of entryPaths) {
		const file = fileURLToPath(new URL(entry, root));
		await assert.doesNotReject(() => readFile(file), `${entry} should exist`);
	}
	assert.equal(typeof packageJson.scripts?.build, "string");
	assert.equal(typeof packageJson.scripts?.test, "string");
});
