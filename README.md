# Zion AI Prompt Forge

Local engineering prompt template builder. Choose one of four tasks and three tones in EN, PT-BR, ES, FR or DE. No prompts are sent to a model, and no tasks are executed. Use only fictional or redacted context. Human review is required.

[Existing app](https://ziontechgroup.com/zion-ai-prompt-forge/) — the linked public version is separate from the proposed branch changes; verify deployment after review.

## Related planning resources
- English: [Free Discovery](https://ziontechgroup.com/en/discovery/#dq) · [Governance checklist](https://ziontechgroup.com/en/ai-governance-checklist/)
- Português: [Free Discovery](https://ziontechgroup.com/pt/discovery/#dq) · [Governance checklist](https://ziontechgroup.com/pt/ai-governance-checklist/)
- Español: [Free Discovery](https://ziontechgroup.com/es/discovery/#dq) · [Governance checklist](https://ziontechgroup.com/es/ai-governance-checklist/)
- Français: [Free Discovery](https://ziontechgroup.com/fr/discovery/#dq) · [Governance checklist](https://ziontechgroup.com/fr/ai-governance-checklist/)
- Deutsch: [Free Discovery](https://ziontechgroup.com/de/discovery/#dq) · [Governance checklist](https://ziontechgroup.com/de/ai-governance-checklist/)

[App directory (English)](https://ziontechgroup.com/apps/) · [Prompt Engineer (English)](https://ziontechgroup.com/ai-prompt-engineer/)

## Validation
Run `node --check app.js && node test-prompts.js` to check 60 combinations and invalid selections. This test does not verify actual deployments or browser rendering. No shared prompt library, persistence, automated regression evaluation or governance certification is implemented.

© 2026 Zion Tech Group
