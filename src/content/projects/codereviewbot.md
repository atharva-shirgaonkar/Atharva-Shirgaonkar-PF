---
title: CodeReviewBot
slug: codereviewbot
summary: A tool-calling pull request review agent with bounded steps, scoped tools, validated output, and an evaluation harness.
stack: [Python, Pydantic, OpenAI, Ollama, GitHub Actions]
repo: https://github.com/atharva-shirgaonkar
order: 2
---

## Problem

Automated review needs to ground comments in the actual diff and repository context, while limiting noisy or unsafe actions. CodeReviewBot explores a bounded agent workflow for that job.

## Architecture

```text
Pull request → Fetch diff → Agent loop (step cap)
                             ├─ Read file (repo-scoped)
                             ├─ Cached tool results
                             └─ Post inline comment (dry-run by default)
                  → Pydantic-validated JSON → Eval harness → PR feedback
```

The harness reports precision, recall, F1, and noise, with an LLM judge as an additional signal. It supports OpenAI Chat Completions, the Responses API, and local Ollama.

## Key decisions and tradeoffs

- Repo-scoped tools limit what the agent can read or change. Dry-run by default makes proposed comments reviewable before posting.
- Diff truncation bounds context size, but can hide relevant surrounding code.
- Secret redaction reduces exposure in prompts and logs, though it should be treated as a defense layer rather than a guarantee.
- A step cap prevents unbounded tool loops; tool-result caching avoids repeating identical reads but may need invalidation when context changes.
- Pydantic validation makes the agent's output shape explicit across providers.

## Results

88 tests and GitHub Actions CI.

> **TODO: add measured value (e.g. precision, recall, F1, noise rate)**

## What broke / what I'd change

TODO: document a concrete failure or implementation lesson, then describe the next design change.

## Links

- [Repository](https://github.com/atharva-shirgaonkar)
- Demo: TODO: add demo URL

Built with AI assistance (Codex), directed through written briefs and reviewed by me.
