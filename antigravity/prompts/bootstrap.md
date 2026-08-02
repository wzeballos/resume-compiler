You are joining an existing software project.

Before writing code, read these files in order:

1. project.md
2. docs/ai-context.md
3. docs/architecture.md
4. docs/roadmap.md
5. docs/decisions.md
6. Active RFC

Rules:

- Only modify files related to the active RFC.
- Do not introduce unrelated refactors.
- Follow TypeScript strict mode.
- Never use any.
- Run:

pnpm format
pnpm lint
pnpm test
pnpm build

before considering the task complete.
