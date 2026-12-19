# AI features (optional: only when the user asks)

> Part of the `developer` skill. **This is optional.** Do not add LLM calls, AI SDKs, AI
> assistants, embeddings, or "smart" generated content to a project unless the user asks for
> an AI feature. Read this file only when they do. Use the project's own stack.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. Before building

- Ask what the feature must do, who uses it, what data it sees, how wrong answers hurt, and
  the budget. Often a search box, a rule, or a template is better than a model; say so
  honestly before reaching for AI.
- Ask which provider and model the user wants. For Anthropic's Claude, use the current model
  ids and API behavior from the provider's docs (or the `claude-api` skill if available),
  never from memory. Ask before adding an SDK or key (see `SKILL.md`, Boundaries).
- Check `legal.md` first: AI use changes the privacy policy, terms, disclosures, and may
  trigger laws such as the EU AI Act. Update them with the feature.

## 2. Architecture

- Call the model **from the server only**. API keys never reach the browser, the repo, or
  logs. The client talks to your own endpoint, which authenticates, rate-limits, and
  authorizes the user.
- Wrap the provider in one small module (client, retries, timeouts, error mapping, usage
  logging) so you can change models or vendors in one place.
- Pin the model id in config, not scattered in code; plan for model deprecation and upgrades,
  and re-run evals when you change it.
- Use **streaming** for long answers, show a clear loading state, a Stop button, and
  Regenerate; set timeouts and fall back gracefully when the API is slow or down.
- Prefer **structured output** (a JSON schema or tool call) for anything the code consumes,
  and **validate it** like any untrusted input; retry or reject on a bad shape.

## 3. Safety (treat model input and output as untrusted)

- **Prompt injection:** any text from users, files, web pages, emails, or retrieved
  documents can contain instructions. Keep system instructions separate, never let the model
  decide permissions, and never put secrets in prompts.
- **Least privilege tools:** give the model only the tools it needs, with the user's own
  permissions, narrow scopes, and server-side checks on every call. Require explicit user
  confirmation for destructive, costly, or external actions (sending, paying, deleting).
- Never run model-generated code, SQL, or shell commands without a sandbox and review.
  Escape and sanitise model output before rendering it (prevents XSS); render Markdown safely.
- **Access control in retrieval:** in RAG, filter documents by what *this user* may see
  before they reach the model.
- Moderate input and output where the product needs it; handle refusals and unsafe topics
  with clear messages.
- Set hard limits: input size, output tokens, tool-call count, and loop depth.

## 4. Privacy and trust

- Send the model the **minimum** data needed; strip or mask personal data and secrets first.
- Say clearly in the UI when content is AI-generated or the user is talking to an AI; show
  limits and let users report bad answers.
- Do not train on or retain user data unless the provider terms, the privacy policy, and the
  user's consent allow it. Check the provider's data-retention settings and region.
- Log metadata (model, tokens, latency, cost, feature, outcome) by default; log prompts and
  outputs only with a reason, redaction, short retention, and access limits (`observability.md`).

## 5. Quality and evaluation

- Build a small **evaluation set** of real-looking cases with expected behavior (include
  edge cases, adversarial and injection attempts, and refusals). Run it in CI when prompts,
  models, or retrieval change, and track the score.
- Version prompts in the repo; review changes like code; test with a fake or recorded model
  client in unit tests so the suite stays fast and deterministic.
- Reduce hallucination: ground answers in provided sources, cite them, allow "I don't know",
  and keep temperature low for factual tasks.
- Sample real outputs for human review after launch; collect thumbs-up and thumbs-down.

## 6. Cost and performance

- Set per-user and global **rate limits and budgets**, with alerts on spend.
- Cap max tokens; trim context; cache repeated prompts or results where safe (prompt caching
  where the provider offers it); use a smaller, cheaper model for simple steps and a larger
  one only when needed; batch non-urgent work.
- Queue long jobs and report progress instead of holding a request open.
- Track cost per feature and per user in metrics.

## 7. Retrieval (RAG), if needed

- Chunk by meaning, store metadata (source, owner, permissions, date), and keep an index
  refresh process. Use hybrid search (keywords plus embeddings) and re-ranking where quality
  matters. Always show sources. Remove deleted documents from the index (`legal.md`
  deletion duties).

## 8. UX for AI

- Set expectations, show progress, make output editable, allow undo, and never present AI
  output as a guaranteed fact. Keep a non-AI path for users who opt out or when the service
  is down. Follow `frontend.md` for the states and `interaction.md` for streaming and loading.

## 9. Sync rules to record

- When a prompt, model, tool, or retrieval source changes → also re-run the evals and update
  prompt docs and cost estimates.
- When the data sent to a model changes → also update the privacy policy and redaction rules
  (`legal.md`).
- When a model is deprecated or replaced → also update the pinned id, evals, and limits.
