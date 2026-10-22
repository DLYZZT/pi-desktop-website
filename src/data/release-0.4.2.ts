// Source: https://github.com/DLYZZT/pi-desktop/releases/tag/v0.4.2
export const releaseSummary = "Discover custom provider models, choose what appears in chat, and keep reasoning settings and existing sessions in sync.";

export const releaseHighlights = [
  {
    id: "model-discovery",
    icon: "ph:magnifying-glass",
    title: "Discover custom models",
    description: "Fetch a model list from your OpenAI-compatible provider. New models merge into your draft without replacing existing settings or adding duplicates.",
    steps: [
      "Open Settings → Models and select a custom provider. Under Connection & discovery, enter the Base URL, API key, and any required headers, then select Fetch model list.",
      "Discovery supports openai-completions and openai-responses APIs, with root URLs, /v1, custom path prefixes, or a full model-list URL.",
      "Review the discovered models and select Save at the bottom. Fetching only updates the draft; it does not change which models are enabled for chat.",
    ],
    note: "Model lists usually provide only IDs and names. Configure reasoning, image input, context limits, and pricing according to your provider's documentation.",
  },
  {
    id: "chat-models",
    icon: "ph:list-checks",
    title: "A clearer model setup",
    description: "Connection & discovery, Chat models, and Advanced keep settings organized. Search providers or full model IDs and see how many models are enabled.",
    steps: [
      "Save new model definitions first, then open Chat models and enable the models you want in the conversation selector. Visibility changes save immediately and update the chat menu.",
      "Search by provider, model name, or full model ID. Advanced JSON and pricing fields stay collapsed until needed; unsaved changes are indicated.",
    ],
    note: "Fetching a model list preserves existing enabled selections. Defining a model and showing it in the chat menu are separate actions.",
  },
  {
    id: "reasoning-mapping",
    icon: "ph:sliders-horizontal",
    title: "Reasoning levels that match",
    description: "The reasoning menu shows your mapping to provider values. Saved model and reasoning changes refresh in existing idle sessions before the next action.",
    steps: [
      "Edit the model's Thinking level map. Each key is a Pi reasoning level; its value is the parameter sent to the provider. The chat menu shows the mapping, such as minimal → max.",
      "Explicitly configure xhigh or max to make those levels selectable, using values your provider supports. Mapping minimal to max does not enable a separate max menu option.",
      "Save your changes. Existing idle sessions refresh before sending, changing reasoning level, or compacting context, preserving the selected model and adjusting available levels.",
    ],
    note: "If the selected model has been removed, choose a model again before sending. Desktop asks for a selection instead of silently switching models.",
  },
  {
    id: "provider-renaming",
    icon: "ph:pencil-simple",
    title: "Rename providers with continuity",
    description: "Renaming carries over enabled models, defaults, reasoning settings, compaction settings, and Auto routing. Existing sessions keep working after a restart.",
    steps: [
      "Edit the provider name and use Save at the bottom. Names must be nonempty and unique; there is no separate Rename action.",
      "Default models, enabled selections, reasoning, compaction, and Auto routing references migrate together. Existing sessions retain the corresponding model, including after restarting the app.",
    ],
    note: "Migration recovery preserves unrelated user edits and stops automatic replay if references conflict. Configuration or migration errors do not prevent creating or opening sessions.",
  },
] as const;

export const releaseFixes = [
  "Reasoning mappings, selectable levels, and request parameters now agree, including disabled, default, and custom mappings.",
  "Migration progress stays in Desktop's own state files. Interrupted writes can be retried safely, concurrent changes are protected, and unaffected project settings are not rewritten.",
];
