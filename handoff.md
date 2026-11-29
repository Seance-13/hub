# HANDOFF.md

**Handoff prompt — paste this into the next AI session to resume work on `Seance-13/hub`:**

---

You are picking up work on the repository **Seance-13/hub** (branch `arena/7927753b-hub`), using a zero-install, browser-only setup: GitHub Codespaces + Cline/OpenCode with rotating free API keys (OpenRouter, Groq, Mistral). Commit and push all changes to this branch, and never switch branches.

**What this project is:** A README documenting **Strategy 1 — the Cloud-Tab "AgentHop"**: a browser-based build workflow using GitHub Codespaces + free AI API keys. Strategy 2 and 3 content was intentionally removed per the user's decision to use Strategy 1 only.

**What's done:**
- `README.md` was reformatted into structured Markdown (headings, lists, bold emphasis).
- The README was rebuilt to cover **Strategy 1 only** (setup steps, API key rotation workflow, Copilot Free bonus, Two Golden Rules, next steps).
- Commits: `6ab3af3` (initial reformat) and `adae92c` (Strategy 1 rebuild) on the previous branch `arena/f35f7926-hub`; `d27632e` (same Strategy 1 rebuild) on the current branch `arena/7927753b-hub`, committed and pushed to origin.
- PR #1 (initial reformat) was merged into `main`. PR #2 (`arena/f35f7926-hub` → `main`, the Strategy 1 rebuild) is still open: https://github.com/Seance-13/hub/pull/2 — its README is byte-identical to the current branch's README.

**What works:** The current branch is clean, fully committed, and pushed. Its README matches PR #2 exactly.

**What needs to happen next:**
1. Decide how the Strategy 1 README lands on `main`: either merge PR #2 (`gh pr merge 2 --merge`) or open a PR from `arena/7927753b-hub`. Only merge on the user's instruction.
2. If the user requests more README changes, edit `README.md`, commit on this branch with a descriptive message, and push to `origin arena/7927753b-hub`.
3. Keep all content changes faithful to the existing README's meaning — no new strategies or external facts.
4. Update this `HANDOFF.md` (keep the prompt format) whenever the state changes, so the next handoff is accurate.

**Current state at time of handoff:** README Strategy 1 rebuild is done and pushed on `arena/7927753b-hub`. No open tasks from the user. Wait for further instructions on the README or PR #2.
