import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { DefaultResourceLoader, SettingsManager } from "@earendil-works/pi-coding-agent";

test("Pi loads the extension and registers the questionnaire wrapper", { timeout: 10_000 }, async (t) => {
	const directory = await mkdtemp(join(tmpdir(), "pi-telegram-ask-"));
	t.after(() => rm(directory, { recursive: true, force: true }));
	const loader = new DefaultResourceLoader({
		cwd: directory,
		agentDir: directory,
		settingsManager: SettingsManager.inMemory(),
		additionalExtensionPaths: [fileURLToPath(new URL("../extensions/index.ts", import.meta.url))],
		noExtensions: true,
		noSkills: true,
		noPromptTemplates: true,
		noThemes: true,
		noContextFiles: true,
	});

	await loader.reload();
	const { errors, extensions } = loader.getExtensions();
	assert.deepEqual(errors, []);
	assert.equal(extensions.length, 1);
	assert.deepEqual([...extensions[0].tools.keys()], ["ask_user_question"]);
});
