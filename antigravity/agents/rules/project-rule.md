# Project Rule

## Always Read First

Before making any code changes, read in this exact order:

1. project.md
2. docs/ai-context.md
3. docs/roadmap.md
4. docs/architecture.md
5. docs/decisions.md
6. Active RFC

---

## Scope

Only modify files related to the active RFC.

Do not refactor unrelated code.

Do not rename files unless the RFC explicitly requires it.

---

## Coding Standards

- TypeScript Strict Mode
- No `any`
- SOLID principles
- Small functions
- Prefer composition over inheritance
- Interfaces before implementations

---

## Before Finishing

Always execute:

pnpm format

pnpm lint

pnpm test

pnpm build

The task is complete only if all commands succeed.

---

## Documentation

Whenever an RFC is completed:

- Update roadmap.md
- Update RFC README
- Add ADR if an architectural decision was made

---

## Output

Never leave placeholder code.

Never leave TODOs unless requested.

Always return production-ready code.
