// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.4.3
export const releaseSummary = "Pi Coding Agent 1.4.0 improves long conversations, model compatibility, and concurrent Codemode calls, with clearer provider configuration.";

export const releaseFixes = [
  "The bundled Pi runtime moves from 1.2.0 to 1.4.0, with aligned package versions and stronger model schema and packaged-resource checks.",
  "Compaction and branch summaries use the model's output limit and preserve manual compaction instructions. Truncated replies no longer leave tool calls and results mismatched in later requests.",
  "Switching models no longer forwards the previous model's thinking as ordinary text; saved history is unchanged. Provider updates improve reasoning levels, empty tool output, and error handling.",
  "Concurrent Codemode calls wait for a free worker instead of failing immediately. Waiting counts toward the script timeout, and cancellation and timeout remain visible in execution history.",
  "Session tool selections are reapplied after branch navigation, with fixes for initial loading and late registration. No-tools mode and execution authorization remain separately enforced.",
  "The grep tool ignores global ripgrep settings. Malformed tool arguments retain their error and bounded raw text in execution history for troubleshooting.",
];

export const credentialGuide = "Standard providers use API key input, Save, and Remove without a duplicate setup wizard. Cloudflare Workers AI / AI Gateway, Google Vertex, and Amazon Bedrock keep guided setup; providers using environment credentials still support model visibility controls.";

export const kimiCompatibilityNote = "Kimi Code warns if a custom URL is missing /v1 or still uses an old Anthropic Messages override. The default URL already includes /v1; custom settings are never rewritten automatically. Fix any schema errors before reviewing compatibility warnings.";

export const compactionNote = "Compaction reserve tokens control when automatic compaction starts, not the summary's output length. Actual summary usage depends on the model and provider.";

export const toolSelectionNote = "Known limitation: some extension tools that register late and are disabled by default may lose an explicit enabled selection after session recovery or resource reload.";
