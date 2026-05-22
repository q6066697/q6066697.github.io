---
title: "LLM-powered support Telegram bot"
lang: "en"
summary: "The client needed to reduce first-line support load. I designed a Telegram bot connected to a language model via API: it answers common questions, keeps dialogue context and escalates complex requests to a human operator."
result: "The bot resolves a significant share of routine requests without human involvement and runs around the clock."
tags: ["Telegram", "LLM API", "Support"]
order: 1
---

The goal was to relieve first-line support from repetitive questions. I mapped the dialogue scenarios, identified common requests and built the bot in Python through vibe-coding.

The bot stores conversation context, so users don't have to repeat themselves. For questions outside the knowledge base, it cleanly hands the dialogue over to an operator without losing history.
