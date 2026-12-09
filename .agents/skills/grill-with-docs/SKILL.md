---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
disable-model-invocation: true
---

Call the Skill tool twice, for "grilling" and "domain-modeling".

## Boundaries

This skill never changes source code. The only files it may write are `GLOSSARY.md` and `docs/adr/*`. The user confirming the final recap means the shared understanding is right, not that they want it implemented. After the confirmation, stop: summarise, and let the user ask for the implementation in a separate request.
