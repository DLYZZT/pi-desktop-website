// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v1.0.0
export const releaseSummary = "Preview SVG diagrams in chat and Markdown files, configure models by task, and pick up long sessions where you left off. This release includes Pi Coding Agent 1.11.0 and Herdr 0.9.5.";

export const svgGuide = "In chat and Markdown files, use a code block labeled svg or place <svg>…</svg> in its own paragraph. Switch from the static preview to the source to copy it. Diagrams with scripts, external resources, or more than 256 KiB of source show only the code.";

export const mathGuide = "LaTeX now accepts \\(…\\) for inline formulas and \\[…\\] for display formulas. You can still use $…$ and $$…$$.";

export const modelTypeGuide = "In Settings → Models, configure and test custom models separately for chat, decisions, and image generation, even if they share an ID. Tests send real requests and may incur charges.";

export const billingGuide = "Open Session info to see whether your last Radius request used subscription credits or pay-as-you-go billing.";

export const fileReferenceGuide = "Type @ in the composer and browse folders one level at a time. When you select a file, Desktop inserts its path and preserves any @ signs and full-width spaces in the name.";

export const releaseChanges = [svgGuide, mathGuide, modelTypeGuide, billingGuide, fileReferenceGuide];

export const sessionRecoveryGuide = "You can reopen sessions with over 10,000 tool calls, send messages, and create branches even if part of the execution log is damaged. Recovery never reruns tools. Copies keep readable records from the selected branch and flag gaps in the history.";

export const modelFilterGuide = "The chat picker, Settings, and session diagnostics use the same model filters. For example, deepseek/* matches only models from DeepSeek. Shorthand such as openrouter/free also works.";

export const channelDeliveryGuide = "WeChat keeps receiving messages from other contacts during long tasks and retries attachment transfers in stages after temporary network errors. Feishu and Telegram combine queued progress updates.";

export const channelSettingsGuide = "Channel settings keep unsaved edits when they refresh. Separate multiple IDs in a list with spaces, commas, or full-width commas.";

export const releaseFixes = [sessionRecoveryGuide, modelFilterGuide, channelDeliveryGuide, channelSettingsGuide];

export const cliUpgradeNote = "If Desktop and Pi CLI share models.json, upgrade Pi CLI to 1.11.0 or later before saving the new model types.";

export const modelRepairGuide = "Preview the suggested fixes for older model settings and apply them to the draft. When you save, Desktop backs up the original file as models.json.bak.";

export const modelRefreshGuide = "If your default model is unavailable, refresh the model catalog and manually choose a replacement. Check any affected Auto routes before sending your next message.";

export const upgradeNotes = [
  cliUpgradeNote,
  modelRepairGuide,
  modelRefreshGuide,
  "Both macOS builds (Apple Silicon and Intel) are signed and notarized. The unsigned Windows x64 Beta shows an unknown publisher and may trigger SmartScreen. Update the Linux x64 AppImage manually.",
];
