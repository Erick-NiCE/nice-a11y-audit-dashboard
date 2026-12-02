# ai group: components for the integrator's library tables

Group `ai` (session S4). One line per component: name, what it is for, source covered. Agentic sources are `packages/agentic-ui/src/components/*.tsx` in the plugin repo. Components marked "Lynn-designed" are not yet validated against product designs.

## Ported from Agentic

| Component | What it is for | Source covered |
|---|---|---|
| AiLabel | Sparkle and caps label that marks AI-generated content; `shimmer` while working | Agentic AiLabel |
| AiBriefingCard | Label, narrative, stat chips and recommended actions on the AI gradient surface; collapsible, refreshable | Agentic AiBriefingCard |
| RecommendedActionCard | A recommendation with value chip and one primary action; reports `onAction` only | Agentic RecommendedActionCard |
| AttentionFeed | Heading, count filter chips (toggle buttons) and a list of rows | Agentic AttentionFeed |
| AttentionItem | One feed row: category badge, one sentence, one action; optional `Reveal` | Agentic AttentionItem |
| SuggestionChip | Pill that suggests a question to ask | Agentic SuggestionChip |
| FollowUpChips | Labeled group of follow-up suggestion chips | Agentic FollowUpChips |
| AskBar | Auto-growing textarea, scope selector, send that becomes stop; controlled or uncontrolled, ref to the textarea | Agentic AskBar |
| Message | One conversation turn: user bubble or labeled assistant response | Agentic Message |
| ReasoningSection | Collapsible "how I got this" with shimmering heading while streaming | Agentic ReasoningSection |
| StreamingText | Streamed markdown with caret, polite live region, static mode; fixes the literal-asterisk bug | Agentic StreamingText |
| CitationChip | Inline count chip marking the evidence behind a sentence | Agentic CitationChip |
| SourceChips | Provenance row: "Based on", dataset chips, time range, see more | Agentic SourceChips |
| FeedbackBar | Copy, retry and thumbs (toggle buttons) under an answer | Agentic FeedbackBar |

## Gap designs (Lynn-designed, not yet validated against product designs)

| Component | What it is for | Agentic gap covered |
|---|---|---|
| ApprovalGate | A person confirms an agent action before it runs; never auto-confirms, outcome announced, focus moves to the outcome | Approval gate |
| ToolCallTrace | Expandable list of tool calls with input, result, status and timing | Tool-call trace |
| AgentPlan | Ordered plan with progress bar and per-step status (done, active, failed, skipped, pending) | Agent plan with progress |
| HandoffBanner | Agent to human (or back) handoff: requested, waiting, connected | Human and agent handoff |
| AgentStatus | Available, working or offline presence with name and task | Agent status and presence |
| ConfidenceMeter | Low, medium or high confidence as a word plus segmented bar or `GaugeRing`, with a basis line | Confidence indicator |
| UndoBar | Reverts something an agent just did; countdown pauses on hover and focus | Undo |
| AgentError | Failure, refusal, blocked or timeout state with retry and details | Error and "agent could not" states |
