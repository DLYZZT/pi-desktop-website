// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.4.1
export const releaseSummary = "Pi Coding Agent 1.2.0 brings Windows PowerShell support, recoverable model settings, and more reliable tools, channels, and startup.";

export const releaseHighlights = [
  {
    id: "agent-shell",
    icon: "ph:terminal-window",
    title: "Windows PowerShell support",
    description: "Use PowerShell 5.1 or 7 for Agent commands on Windows. Choose the default shell for new sessions while existing sessions keep their current shell.",
  },
  {
    id: "model-recovery",
    icon: "ph:sliders-horizontal",
    title: "Recover model configuration",
    description: "See which fields need fixing when models.json is invalid. Sending pauses until you repair and reload the configuration, helping prevent requests to an unintended endpoint.",
  },
  {
    id: "mcp",
    icon: "ph:shield-check",
    title: "Consistent tool permissions",
    description: "MCP aliases, tool search, and nested Codemode calls follow the same permission checks. Upgrading keeps existing session and channel grants within their original scope.",
  },
  {
    id: "channels",
    icon: "ph:paper-plane-tilt",
    title: "More reliable channel replies",
    description: "Attachments stay with the correct turn. Cancelled or extension-handled messages no longer affect later Desktop turns or resend the previous assistant reply.",
  },
] as const;

export const shellGuide = [
  "On Windows, open Settings → General → Default Agent shell and choose PowerShell or Bash. New sessions default to PowerShell; this setting only affects newly created sessions.",
  "PowerShell 7 is preferred when available; Windows PowerShell 5.1 is also supported. In Developer Tools, select an executable if needed and refresh tool status after installing or changing its path.",
  "Existing sessions keep their shell and tool grants. Changing the default does not grant command access to a session with no tools. Bash and PowerShell run with your local user permissions, not in a security sandbox.",
  "Split very long PowerShell commands. Commands over the Windows length limit are rejected before execution rather than silently truncated.",
];

export const modelRecoveryGuide = [
  "Pi 1.2.0 rejects the entire models.json configuration if schema validation fails, so all custom providers and model overrides become inactive. Desktop pauses sending in both desktop and channel sessions.",
  "Open Settings → Models and fix the reported fields. For fields that cannot be edited there, edit ~/.pi/agent/models.json manually. Line comments and trailing commas are supported.",
  "Reload the configuration from disk, then reload the session before sending again. Review the selected model and Auto routing after recovery.",
];

export const openRouterNote = "OpenRouter refreshes its model directory using the current account's permissions. Desktop and Pi CLI share the cache in ~/.pi/agent/; after changing accounts or starting offline, reconnect and refresh to replace a stale or different account's catalog.";

export const releaseFixes = [
  "PowerShell handles Chinese text, emoji, multiline scripts, quotes, and interleaved output more reliably, with improved cancellation, timeouts, exit status, and process-tree cleanup.",
  "Settings and optional channel, terminal, and Markdown dependencies load on demand. The first-open blank screen is fixed; loading dialogs support Close, Esc, backdrop dismissal, and correct keyboard focus.",
  "Windows retries configuration saves when files are temporarily busy. Installer improvements include the Herdr extraction fix, repair and rollback checks, resource integrity, and SBOM validation.",
  "Pi 1.2.0 tool metadata is adapted for the interface, restoring tool lists without exposing internal extension paths. Unavailable tools and changed paths update their selectable state.",
];
