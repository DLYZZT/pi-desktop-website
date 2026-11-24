// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.5.1
export const releaseSummary = "Long conversations reopen more reliably, and large tool results and extension messages load their details on demand. The bundled Pi Coding Agent stays at 1.5.0.";

export const releaseFixes = [
  "Turns that exceed the history page budget can load in segments, so earlier messages remain accessible in order.",
  "History pages preserve regular previews and reduce the preview of an oversized message when needed. The full history remains on disk.",
  "Large structured details in tool results and extension messages load on demand. Loaded tool details expand as JSON, while edit tools keep their diff view.",
];
