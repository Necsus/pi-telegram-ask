// The 2.16.0 release exports TypeScript source that fails to type-check against
// Pi 1.10's readonly render rows. Keep only the public entry point we use until
// https://github.com/juicesharp/rpiv-mono/commit/7c669d083 ships in npm.
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function registerLocalAskUserQuestionExtension(pi: ExtensionAPI): void;
