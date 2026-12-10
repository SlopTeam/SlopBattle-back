## Agent skills

### Issue tracker

Issues live in GitHub Issues (SlopTeam/SlopBattle-back), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Skills de cadrage

Les skills de cadrage (`grill-with-docs`, `grill-me`, `grilling`, `domain-modeling`) ne modifient jamais le code source : seuls `GLOSSARY.md` et `docs/adr/` peuvent être écrits. Une confirmation de récap n'est pas une demande d'implémentation.

