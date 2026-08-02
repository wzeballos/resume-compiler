# Career Compiler

## Project Overview

Career Compiler es un compilador de currículums escrito en TypeScript.

Convierte un Resume escrito en Markdown hacia múltiples formatos de salida.

---

# Estado

RFC Activo:

RFC-007

Estado:

✅ Completado

---

# Leer primero

Toda IA debe leer estos documentos antes de modificar código.

1. docs/ai-context.md
2. docs/roadmap.md
3. docs/arquitecture.md
4. docs/decisions.md
5. rfcs/RFC-005/README.md

---

# Flujo

Markdown

↓

Parser

↓

Resume

↓

Validator

↓

Renderer

↓

HTML

↓

PDF

---

# ResumeCompiler (RFC-005)

El flujo anterior ya está conectado end-to-end mediante `ResumeCompiler`:

```ts
const compiler = new ResumeCompiler();
const html = compiler.compile(markdown);
```

Lanza `ValidationException` (con el `ValidationResult` completo) si el Resume es inválido.

---

# Comandos obligatorios

Antes de terminar cualquier cambio ejecutar:

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe quedar en verde.

---

# Restricciones

- No usar any.
- No romper compatibilidad.
- Interfaces antes que implementaciones.
- Código modular.
- TypeScript strict.
- Sin dependencias innecesarias.

---

# Convención

Un RFC se considera terminado únicamente si:

✅ Tests pasan

✅ Lint pasa

✅ Build pasa

✅ README del RFC actualizado

✅ Roadmap actualizado
