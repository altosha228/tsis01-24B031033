---
id: 1
date: 2026-12-06
tool: Google Gemini
model: Gemini 3 Pro
stage: planning
---

## Prompt summary
Generate functional/non-functional requirements, user stories, privacy classification, PlantUML architecture diagrams, and an `AGENTS.md` specification for a zero-dependency trilingual static portfolio site (`Alturir`).

## Exact prompt
Create a complete engineering specification for a static personal portfolio website for handle "Alturir" (KBTU Computer Hardware & Software student, Lyceum #90 graduate, hardware repair & LiFePO4 backup power projects, Telegram-only contact). Include 8 functional requirements, 6 non-functional requirements, 6 user stories with acceptance criteria, privacy rules (zero cookies/analytics/PII), PlantUML component/sequence diagrams, and a strict AGENTS.md file for Bolt.new so it generates pure HTML5, CSS3, and Vanilla JS without frameworks or external CDNs.

## Complete response
Generated the full requirement matrix (`FR-01`–`FR-08`, `NFR-01`–`NFR-06`), user stories (`US-01`–`US-06`), privacy boundaries, `docs/diagrams/component.puml`, `docs/diagrams/sequence.puml`, and `AGENTS.md` enforcing a 4-file static architecture (`index.html`, `styles.css`, `i18n.js`, `app.js`) with trilingual (`kk`/`ru`/`en`) support via `data-i18n` attributes and `localStorage` persistence.

## Output used
Used the requirement matrix in `docs/01_requirements.md` and `docs/requirements.csv`, privacy rules in `docs/02_content_privacy.md`, UML sources in `docs/diagrams/`, and `AGENTS.md` as the system specification for initial code generation.

## Problems found
Initial draft included placeholder social links (GitHub/LinkedIn) in the contact section and referenced generic placeholder project titles instead of exact hardware specifications.

## Changes made
Removed all non-Telegram contact links to enforce strict privacy boundaries and populated exact technical project details (12V 105Ah LiFePO4 backup pack with SVC DIL-1000 inverter, high-voltage step-up transformer winding, and SMPS component-level repair).

## Verification sources
- `AGENTS.md`
- `docs/01_requirements.md`
- `docs/requirements.csv`
- `docs/diagrams/component.puml`