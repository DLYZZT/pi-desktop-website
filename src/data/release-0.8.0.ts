// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.8.0
export const releaseSummary = "Find models by source and star the ones you use most. Codemode can start as soon as the MCP servers your script needs are ready. The bundled Pi Coding Agent moves from 1.8.0 to 1.10.0.";

export const modelSearchGuide = "In chat or Settings → Models, search by name, full model ID, or source tag. For llama.cpp, the tags distinguish presets, cached models, and draft models.";

export const modelOrderGuide = "Choose “Recommended” or “By name”. Exact ID matches come first, followed by favorites. Refreshing the list keeps your manual selection.";

export const favoritesGuide = "Click the star beside a model to add it to your favorites. Chat and Settings share the list on this device, even after a restart. Starring a model leaves your default and enabled models unchanged.";

export const autoGuide = "The composer and system prompt keep the Auto label. Beside Auto, you can see the last model used and its thinking level. Chat usage and costs are tracked per model.";

export const mcpDiscoveryGuide = "Even on the first run, Codemode waits only for the MCP servers the script names. If a connection fails or a server requires sign-in, Desktop warns that some tools may be missing.";

export const mcpCompatibilityGuide = "If a model API rejects a parameter name, only the affected MCP tool switches to Codemode. The tools panel explains why. Desktop keeps the direct setting and individual permissions, and other tools on the server work as configured.";

export const releaseChanges = [modelSearchGuide, modelOrderGuide, favoritesGuide, autoGuide, mcpDiscoveryGuide];

export const pluginGuide = "After changing plugins, select “Reload session” to apply the changes to an open session, even after removing the last plugin. Removing a local plugin leaves its source files intact.";

export const browserGuide = "With no tabs open, enter a URL and press Enter, click +, or select “Open a new tab”. Switching sessions clears the previous session’s address. Open panels reflect profile changes immediately.";

export const downloadGuide = "With “Ask every time” selected, you can rename the download and choose where to save it in the system dialog.";

export const skillPaths = "Project skills go in .pi/skills/ under the project folder. Global skills default to ~/.pi/agent/skills/.";

export const releaseFixes = [
  mcpCompatibilityGuide,
  "Desktop finds local plugin packages during project and global updates. Reloading a session unloads removed plugins, even if you removed the last one. The source files stay on disk.",
  browserGuide,
  "Browser downloads set to “Ask every time” now finish writing the file after you confirm its name and location. Progress no longer stalls at 100%.",
  "The installer now shows .pi/skills/ under the project folder for project skills. The global default remains ~/.pi/agent/skills/.",
];

export const radiusGuide = "Radius has retired radius/balanced. Choose another model before continuing an affected session. In Settings → Models, replace and save any defaults and Auto routes that use it. Choose radius/deepseek-v4.1-flash if available. Your session history is preserved.";

export const codemodeGuide = "In “only” mode, Codemode shows the model the signatures and usage of enabled tools. Calls still go through Codemode and the usual permission checks.";

export const extensionGuide = "Extensions that register tools dynamically should use pi.registerPendingNamespace(namespace, ready). Codemode’s reachesTools() now returns an empty list.";

export const googleSignInNote = "Google AI Ultra sign-in is not yet available in Desktop. Existing Pi CLI credentials are preserved.";

export const upgradeNotes = [
  radiusGuide,
  codemodeGuide,
  extensionGuide,
  googleSignInNote,
  "The Apple Silicon and Intel builds are signed and notarized. Windows x64 ships as an unsigned Beta and may show a SmartScreen prompt. Update the Linux x64 AppImage manually.",
];
