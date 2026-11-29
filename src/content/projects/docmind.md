---
title: DocMind
slug: docmind
summary: A multi-tenant retrieval-augmented Q&A system that answers questions over uploaded documents with citations.
stack: [FastAPI, Celery, Redis, pgvector, text-embedding-3-small, Alembic, Docker Compose]
status: In development
repo: https://github.com/atharva-shirgaonkar
order: 3
---

## Problem

Teams need answers grounded in their own documents, with enough source context to verify each response and tenant boundaries to keep data separated.

## Architecture

```text
Upload → FastAPI → Celery + Redis workers → chunk + embed → pgvector
Question → tenant filter + retrieval → LLM → cited answer
```

## Key decisions and tradeoffs

- Celery workers keep document processing out of the request path, at the cost of operating a queue and handling retries.
- pgvector keeps embeddings near relational metadata and tenant filters. Index choice and retrieval quality need validation against a representative corpus.
- `text-embedding-3-small` offers a compact embedding option; chunking and retrieval settings still determine practical relevance.
- Alembic and Docker Compose make schema changes and local service dependencies reproducible.

## Results

> **TODO: add measured value (e.g. retrieval recall, p50 latency)**

## What broke / what I'd change

TODO: document a concrete failure or implementation lesson, then describe the next design change.

## Links

- [Repository](https://github.com/atharva-shirgaonkar)
- Demo: TODO: add demo URL
