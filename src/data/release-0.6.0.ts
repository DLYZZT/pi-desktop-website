// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.6.0
export const releaseSummary = "The bundled Pi Coding Agent moves from 1.5.2 to 1.6.1. You can find a session by a phrase from a past reply, return to a pending permission request, and see which model handled an Auto retry.";

export const sessionSearchGuide = "In the sidebar, select “Include message text” and search for a filename or a phrase from a reply. Results show the matching sessions with excerpts from the original messages.";

export const pendingRequestGuide = "Extension dialogs identify permission requests, questions, and sign-ins. If you switch sessions, return to the one marked “Waiting for input” to answer before the original timeout. Permission dialogs focus Cancel. Tab and Shift+Tab move between controls, and Esc declines the request. Stopping the command cancels its pending request.";

export const autoRetryGuide = "Each Auto retry shows its reason and attempt number. Expand the provider response for details. If you enable retries with the other configured model, a switch shows both model names. When the models use different providers, the provider handling the retry bills that usage. A final error appears after retries run out.";

export const imageInputGuide = "Check the model menu before attaching an image. It shows whether the model supports images, accepts text only, or depends on Auto’s choice. The composer warns before sending to a text-only model. If a file read sent only a placeholder, the history names the model that received it.";

export const cliHistoryGuide = "Open a Pi CLI session in Desktop to review ! and !! commands, their output, exit codes, and cancellation status. Commands run with !! are marked as excluded from model context. For long output, copy the file path or read it a page at a time. The preview explains if the file expired or could not be saved.";

export const chatNoticesGuide = "Under Settings → General → Global chat notices, choose which notices to show for cache misses, cache warming costs, compaction and branch summary costs, and discarded reasoning. The settings also show overrides from trusted projects.";

export const releaseChanges = [
  sessionSearchGuide,
  pendingRequestGuide,
  "Extensions can paste at the current selection, replace a draft, or clear it. They can read the result immediately after consecutive pastes and use macOS accessibility selections. The composer keeps a stable name for screen readers and returns to Send when a reply finishes or stops.",
  autoRetryGuide,
  imageInputGuide,
  cliHistoryGuide,
  chatNoticesGuide,
  "Codemode scripts can inspect the structured output fields declared by MCP tools. When a decision model’s provider returns a responseId, it appears in both the result and the execution details.",
];

export const releaseFixes = [
  "If a generated title contains only numbers or describes what the Agent plans to do, Desktop uses your first question as the session title.",
  "When you open a session, Desktop reports an extension load failure once. Outdated model filter entries no longer trigger repeated notifications. In an empty session, the compaction button explains when it becomes available.",
];

export const providerDefaultsNote = "New sessions prefer a valid configured model. The provider defaults are now GPT-6.2 Sol for OpenAI, Azure, and OpenAI Codex, and mistral-medium-latest for Mistral. If a saved session used a retired model, choose a replacement in the model menu before continuing.";

export const sharedSettingsNote = "If you also use Pi CLI 1.5.2 or 1.6.0, back up ~/.pi/agent/settings.json before upgrading. Saving global settings, including cache warming or global plugin changes, migrates the old showCacheMissNotices switch to four settings. Those CLI versions hide notices by default again on their next reload.";

export const upgradeNotes = [
  providerDefaultsNote,
  sharedSettingsNote,
  "The find tool matches paths relative to the search root. Use src/*.ts for files directly inside the root’s src folder, or **/src/*.ts to include src folders in nested projects.",
  "For a custom Chat Completions gateway that requires the developer role, set both reasoning: true and compat.supportsDeveloperRole: true on the reasoning model. Non-reasoning models use the system role.",
  "Extension components reuse the lines returned by render(). To append a footer, return a new array such as [...super.render(width), footer].",
  "The Apple Silicon and Intel builds are signed and notarized. Windows x64 ships as an unsigned Beta and may show a SmartScreen prompt. Update the Linux x64 AppImage manually.",
];
