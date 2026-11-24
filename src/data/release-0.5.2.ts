// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.5.2
export const releaseSummary = "This release updates the bundled Pi Coding Agent to 1.5.2, adds session recovery for missing project folders, and improves streaming Markdown and scrolling in long conversations.";

export const releaseFixes = [
  "When a project folder is moved or deleted, you can continue in a new folder with a chat-only copy that retains message branches and recorded tool output. Messaging channels tied to the original session pause model requests while its folder is unavailable.",
  "If the last history record is incomplete, Desktop shows the line number and can copy the complete records. If the source history changes before confirmation, choose the folder again to copy the current history.",
  "Streaming Markdown reuses finished blocks, highlights code when the closing fence arrives, and resolves reference links during generation. The conversation minimap does less work during scrolling, and the chat scrollbar works in narrow windows.",
  "MCP tool grants for different services can be saved concurrently. Revoking access, cancelling a request, or removing a tool invalidates the pending confirmation. Reopening a session uses the latest saved tool selection.",
  "The grep tool resolves glob patterns relative to the search directory. It reports the match limit only when results are omitted and keeps the trailing context for the last match.",
  "Anthropic endpoints that support message threading can receive only new messages on subsequent turns. When history changes, the client sends the full context again.",
  "Desktop and Pi CLI lock the same credentials file when it is accessed through a symbolic link, preventing concurrent saves or refreshes from losing updates.",
];

export const promptCacheNote = "By default, eligible models can warm the prompt cache while idle, which can use extra tokens. Desktop usually stops warming after about 10 idle minutes when it releases the session runtime. Under Settings → General → Prompt cache warming, choose During long tool runs or Off to limit warming. This setting is shared with Pi CLI.";

export const chatCompletionsNote = "When a session has tool history and the active tool set is empty, requests to OpenAI-compatible Chat Completions gateways omit the tools field by default. If an older gateway expects tools: [], set compat.requiresToolsWithToolHistory to true in the model configuration.";
