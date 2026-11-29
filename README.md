# Strategy 1: The Cloud-Tab "AgentHop"

**GitHub Codespaces + Free API Keys** — a full cloud workspace that runs inside a normal browser tab, with no local installations and swappable free AI models.

Instead of installing an app on a computer, you use **GitHub Codespaces**. Free GitHub accounts get **120 core-hours/month** (roughly 60 hours of active building).

## How to set it up (100% in browser)

1. Go to **GitHub.com**, create a new empty repository, and click the green **Code** button → **Codespaces** → **Create codespace on main**.
2. Inside the browser workspace, click the **Extensions** icon on the left sidebar and search for **Cline** or **OpenCode** (both install directly into your cloud tab, not onto the physical computer).

## How you bypass usage limits

- Open **OpenRouter.ai**, **Groq.com**, and **Mistral.ai** in separate tabs and log into all of them using **"Continue with GitHub."** Grab a free API key from each.
- Paste **Key #1** into Cline/OpenCode and prompt your app in plain English. It will automatically write files, run the server, and pop open a **Live Preview** tab in your browser.
- When **Key #1** hits its daily limit, open Cline's settings, paste **Key #2**, and prompt: **"Keep going."**
- **Bonus built-in freebie:** you also get **GitHub Copilot Free** built into that exact same Codespace tab for extra monthly Agent Mode prompts.

## Two Golden Rules for Shared / Browser-Only Devices

### 1. Always Commit Before Closing the Tab

At the end of every session, tell the AI: **"Save all changes and push to my GitHub repository."** That way, if you close the browser or switch computers, nothing is lost.

### 2. Keep a HANDOFF.md File in Your Repo

Whenever you switch from one free AI to another, end your prompt with: **"Write a short summary of what works and what needs to be built next in HANDOFF.md."** Your next free AI simply reads that file and picks up right where the last one stopped.

## Next Steps

Would you like me to walk you through setting up your first GitHub repository + Codespace step-by-step, or generate the exact starter prompt for the app you want to build?
