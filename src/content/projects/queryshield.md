---
title: QueryShield
slug: queryshield
summary: An LLM gateway that adds identity, budgets, caching, resilience, and per-call cost visibility around provider requests.
stack: [FastAPI, PostgreSQL, Redis, async SQLAlchemy, Docker, OpenAI API]
repo: https://github.com/atharva-shirgaonkar
order: 1
---

## Problem

Direct provider calls leave application teams to rebuild access control, spend limits, cache behavior, and failure handling in every service. QueryShield puts those controls behind one API boundary.

## Architecture

```text
Client → JWT auth → Token budget → Semantic cache → Circuit breaker → LLM provider
                                                       ↘ Cost log → PostgreSQL
```

## Key decisions and tradeoffs

- JWT authentication keeps the gateway stateless while requests still carry user identity into budget checks and logs.
- Daily token budgets are tiered per user. This creates an explicit, predictable spend boundary, at the cost of maintaining usage state.
- Redis semantic response caching can avoid repeated provider calls. Cache similarity and freshness need deliberate thresholds to avoid stale or overly broad matches.
- A circuit breaker limits repeated calls to an unhealthy upstream. It protects the gateway but needs sensible recovery behavior.
- Async SQLAlchemy and per-call records preserve request throughput while keeping model, token, latency, and cost data queryable in PostgreSQL.

## Results

> **TODO: add measured value (e.g. cache hit rate, p50 latency)**

## What broke / what I'd change

TODO: document a concrete failure or implementation lesson, then describe the next design change.

## Links

- [Repository](https://github.com/atharva-shirgaonkar)
- Demo: TODO: add demo URL
