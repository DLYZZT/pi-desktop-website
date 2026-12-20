// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.9.0
export const releaseSummary = "Unify local shells and Herdr Agent terminals in the right-side Terminal panel. Persist project and worktree tabs, start installed Agents from the current directory, and keep Agent views read-only until you explicitly take control. Herdr moves from 0.8.2 to 0.9.5.";

export const unifiedTerminalGuide = "The right-side Terminal panel now hosts local shells and Herdr Agent terminals together. Open multiple tabs, migrate saved Herdr tabs automatically, restore tabs after a refresh, and close a view without stopping a running Agent.";

export const localTerminalGuide = "Local terminal tabs are remembered per project and worktree. Rename tabs, save the panel width independently, and keep up to eight terminals open. Closing a tab, switching sessions, or refreshing the page leaves the Shell running, while ending a running terminal asks for confirmation.";

export const agentLaunchGuide = "From the Agent + menu, create a terminal or launch an installed Agent from the current directory. New Agent tabs start read-only until you take control. If an Agent already exists in the directory, Desktop warns about possible file overwrites and can create a worktree.";

export const herdrViewGuide = "Open an Agent from the Fleet, a notification, or its tab. The Agent view shows waiting-for-confirmation and other states. When an Agent starts waiting for confirmation, Pi Desktop sends a system notification that opens the matching Agent.";

export const herdrUpgradeGuide = "Herdr 0.9.5 replaces 0.8.2 and raises the socket protocol from 20 to 22. Fleet state syncs automatically, multiple Agents of the same type can be named, Letta and Muse Agents are recognized, worktree workspace closing is protected, and a normally closed Herdr reconnects automatically.";

export const releaseChanges = [
  unifiedTerminalGuide,
  localTerminalGuide,
  agentLaunchGuide,
  herdrViewGuide,
  herdrUpgradeGuide,
];

export const terminalReliabilityGuide = "Terminal fixes cover paste, renaming, remembered widths, project selection, tab overflow, focus restoration, Vim freezes, and Windows ConPTY shell PIDs. Cross-platform Terminal, Herdr, and production packaging checks were added.";

export const releaseFixes = [terminalReliabilityGuide];

export const platformNote = "macOS Apple Silicon and Intel, Windows x64, and Linux x64 packages are available. Both macOS builds are signed and notarized. Windows ships as an unsigned Beta and may show a SmartScreen prompt. Linux AppImage updates remain manual.";

export const herdrUpgradeNote = "Managed mode needs one Herdr update in Settings → Developer Tools. Attach mode requires updating the system Herdr yourself. Pi Desktop v0.9.0 no longer supports Herdr 0.8.x.";

export const terminalPermissionsNote = "Local terminals are available only to project sessions. Agent and IM sessions cannot access them. Disable local terminals in Settings → General. A worktree with an open terminal cannot be deleted. Herdr Agents start read-only and require explicit takeover before keyboard input.";

export const piRetainedNote = "Pi Coding Agent 1.10.0 remains bundled. The v0.8.0 model source tags, search and favorites, and Codemode's on-demand MCP server readiness continue to work.";

export const upgradeNotes = [
  platformNote,
  herdrUpgradeNote,
  terminalPermissionsNote,
  piRetainedNote,
];
