# RFC-005 — Compiler Pipeline

## Estado

✅ Completado

---

# Objetivo

Conectar los módulos independientes existentes (`MarkdownParser`, `ResumeValidator`, `HtmlRenderer`) mediante una única clase orquestadora: `ResumeCompiler`.

El usuario final de la librería únicamente debe interactuar con:

```ts
const compiler = new ResumeCompiler();
const html = compiler.compile(markdown);
```

Toda la orquestación interna (parseo, validación, render) queda oculta detrás de este único punto de entrada.

---

# Arquitectura

```
Markdown
   │
   ▼
MarkdownParser
   │
   ▼
Resume
   │
   ▼
ResumeValidator
   │
   ▼
HtmlRenderer
   │
   ▼
HTML
```

`ResumeCompiler.compile(markdown)`:

1. Invoca `parseMarkdown(markdown)` → `Resume`.
2. Invoca `ResumeValidator.validate(resume)` → `ValidationResult`.
3. Si `ValidationResult.valid === false`, lanza `ValidationException` con el `ValidationResult` completo.
4. Si es válido, invoca `HtmlRenderer.render(resume)` → `string`.
5. Devuelve el HTML resultante.

---

# Módulos utilizados

- `parseMarkdown` — `src/compiler/parser/markdownParser.ts`
- `ResumeValidator` — `src/validator/ResumeValidator.ts` (implementación RFC-004, basada en `ValidationResult`)
- `HtmlRenderer` — `src/compiler/renderers/HtmlRenderer.ts`

Ninguno de estos módulos fue modificado.

---

# Nota sobre código obsoleto

El repositorio contiene implementaciones previas fuera del alcance de este RFC:

- `src/compiler/compiler.ts` (función `compile` que lanza excepciones directamente, sin `ValidationResult`)
- `src/compiler/validator/` (validador basado en excepciones)

Estas implementaciones **no fueron eliminadas ni modificadas**. `ResumeCompiler` no las utiliza. Su eliminación queda planificada para un RFC de limpieza (**RFC-006 — Cleanup**) para no mezclar responsabilidades.

---

# Estructura creada

```
src/
  compiler/
    ResumeCompiler.ts
  errors/
    ValidationException.ts

tests/
  compiler.test.ts
```

---

# ValidationException

```ts
class ValidationException extends Error {
  readonly validationResult: ValidationResult;
}
```

Se lanza únicamente cuando `ResumeValidator.validate()` devuelve `valid: false`. No se crearon excepciones adicionales.

---

# Tests

- ✓ compile válido devuelve HTML
- ✓ parser invocado con el markdown recibido
- ✓ validator invocado
- ✓ renderer invocado cuando el resume es válido
- ✓ renderer NO invocado cuando el resume es inválido
- ✓ `ValidationException` lanzada con el `ValidationResult` completo cuando es inválido

---

# Restricciones cumplidas

- Sin `any`.
- Sin `ts-ignore`.
- Sin dependencias nuevas.
- TypeScript strict.
- No se modificó `MarkdownParser`, `ResumeValidator`, `HtmlRenderer` ni el modelo `Resume`.
- No se rompió ninguna API existente (los barrels `src/errors/index.ts` y `src/compiler/index.ts` solo ganaron exports nuevos).

---

# Checklist

Antes de cerrar el RFC ejecutar:

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe finalizar sin errores.

Actualizado:

- roadmap.md
- project.md
- docs/ai-context.md
- rfcs/RFC-005/README.md
