// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.5.0
export const releaseSummary = "Pi Coding Agent 1.5.0 improves tool arguments, long-session summaries, and provider compatibility, with more reliable MCP sign-in and release packages.";

export const releaseFixes = [
  "The bundled Pi runtime moves from 1.4.0 to 1.5.0. Eight runtime packages are pinned together, with schema resources, type declarations, licenses, and legacy extension entry points included.",
  "MCP background refresh only handles existing grants and discards stale results after a new sign-in or sign-out, preventing old requests from overwriting credentials or interactive login state.",
  "JSON Schema tools, including MCP, share argument conversion and validation, such as converting numeric strings and wrapping single values in arrays. Execution history retains the original call and permissions still apply after access is revoked.",
  "Compaction and summaries correctly use OAuth credentials. Branch summaries respect session reasoning and context edits, and failed session-file writes no longer leave memory and saved history inconsistent.",
  "Model updates add GPT-6.1 Terra support and improve Gemini tool schemas, Claude reasoning changes, and Kimi K3.1 Pro parameters. OpenRouter keeps the provider-reported total cost.",
  "Large streaming tool arguments are parsed incrementally; Chinese tool search, output boundaries, UTF-8 chunks, and cancellation are improved. Reordering the same tools avoids redundant system-prompt updates.",
  "Installers validate extension resources, type declarations, and third-party notices. CI and release builds download pinned resources through GitHub's official API with integrity checks, avoiding direct-download HTTP 504 failures.",
];

export const mcpAuthGuide = [
  "Default auto registration uses Pi Desktop's identity. Explicit cimd uses Pi's client metadata document; existing CLI grants keep their original client identity during background refresh.",
  "New OAuth credentials are saved only after login succeeds. Cancelling or failing a login preserves existing authorization.",
];

export const toolParameterNote = "Extension authors: tool parameters follow JSON Schema validation; TypeBox refinements, codecs, and Format.Set() rules no longer apply. Conversion may truncate decimals to integers or turn null into a string. Review tools that require strict raw input.";
