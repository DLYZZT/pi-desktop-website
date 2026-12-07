// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.7.0
export const releaseSummary = "Desktop now groups sessions by project, lets you edit an earlier prompt from the branch tree, and restores open files when you switch back to a project. The bundled Pi Coding Agent moves from 1.6.1 to 1.8.0.";

export const projectGuide = "The sidebar groups sessions from the same Git repository’s worktrees under one project. If two projects share a name, the parent folder identifies each one. You can pin a project or an individual session. Even with every session pinned, the project still shows its session count and new-session button.";

export const branchGuide = "Open Branches in the chat header and select an earlier user or custom message. Desktop returns to the point before that message and puts its text in the composer. “Edit from here” does the same. If you have a draft, confirm to replace it or cancel to keep the draft and the current branch.";

export const panelGuide = "Close the file explorer, browser, processes panel, or Herdr terminal and reopen it from Home in the right panel. Drag tool tabs among other tools and file tabs among other files. Press Esc to cancel a drag. Switching back to a project restores its file tabs and the last panel you selected.";

export const filePreviewGuide = "File previews distinguish same-named files by path. Use Tab to focus a file name or its close button, and Enter on the name to switch files. The preview toolbar wraps in narrow windows. When you collapse the panel, keyboard focus stays on a visible control.";

export const mcpGuide = "MCP connections can negotiate the 2026-07-28 stateless protocol automatically. When a server announces a tool list change, Desktop refreshes its tools. To pin the protocol version, set protocol to \"2026-07-28\" in that server’s advanced JSON.";

export const imageSizeGuide = "When generating images with Codemode, you can request an aspect ratio such as 16:9 and a size such as 2K if the image model supports them.";

export const usageGuide = "Extensions can report subtask tokens and costs with pi.appendUsage(). Session totals include that usage, even after you reopen the session.";

export const releaseChanges = [projectGuide, branchGuide, panelGuide, mcpGuide, imageSizeGuide, usageGuide];

export const releaseFixes = [
  filePreviewGuide,
  "Desktop recognizes Git repositories with empty configuration values and reports when it cannot read Git status. Restoring a worktree session preserves trailing spaces in paths and handles Windows path separators.",
  "If a tool hangs or a model keeps generating, select Stop to start another turn. If the tool has not returned by the end of the wait, its result is marked unknown. Late output stays out of the next reply.",
  "Desktop recognizes more of the responses WeChat sends when a login expires and stops trying to reconnect with the expired credential.",
];

export const openRouterGuide = "For OpenRouter image models that use /images, keep openrouter-images. For /chat/completions, choose “Use chat image API” for the model in Settings → Models and save to switch to openrouter-chat-images. If Pi CLI shares that models.json, upgrade it to 1.8.0 or later to use the new name.";

export const archiveGuide = "Forking an archived session saves the new session in the session directory for the original working folder, unless PI_CODING_AGENT_SESSION_DIR specifies another location. If the working folder has moved, “Choose a new folder to continue” can save a history copy even in a folder you are using for the first time. The original session stays available.";

export const windowsMcpGuide = "For MCP on Windows, put the executable name or full path in command and each argument in a separate entry in the args array. The executable path can contain spaces.";

export const upgradeNotes = [
  openRouterGuide,
  archiveGuide,
  windowsMcpGuide,
  "The Apple Silicon and Intel builds are signed and notarized. Windows x64 ships as an unsigned Beta and may show a SmartScreen prompt. Update the Linux x64 AppImage manually.",
];
