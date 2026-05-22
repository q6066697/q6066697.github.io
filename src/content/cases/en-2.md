---
title: "RAG-based knowledge assistant"
lang: "en"
summary: "The client needed an assistant answering strictly from internal documents, with no hallucinations. I built a RAG-based solution: answers are generated from fragments retrieved from the knowledge base."
result: "The assistant's answers rely on the client's real documents, not the model's general knowledge."
tags: ["RAG", "Knowledge base", "Assistant"]
order: 2
---

The main challenge — the model must not "make things up" and must answer only from the client's documents.

I prepared the knowledge base, set up retrieval of relevant fragments and designed prompts so the assistant relies only on the found context. When the answer isn't in the documents, the assistant says so honestly.
