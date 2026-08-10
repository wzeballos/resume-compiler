# RFC-010 — Modular Template Architecture

## Estado

✅ Completado

---

# Objetivo

Reestructurar `ModernTemplate` como un módulo autocontenido, sin cambiar su comportamiento ni el del pipeline, para dejar la arquitectura lista para futuros templates (`ats`, `classic`, `minimal`).

---

# Arquitectura

```
src/
  compiler/
    templates/
      Template.ts
      index.ts

      modern/
        ModernTemplate.ts
        style.css
        index.ts
```

`Template` sigue siendo la única abstracción (`render(resume: Resume): string`). `ModernTemplate` se movió de `templates/ModernTemplate.ts` a `templates/modern/ModernTemplate.ts`, junto con un `style.css` (estilos mínimos, sin uso todavía) que vive dentro de su propio módulo.

`HtmlRenderer` no cambió su comportamiento; únicamente se actualizó el import para consumir el template a través del barrel:

```ts
import { Template, ModernTemplate } from "../templates";

export class HtmlRenderer implements Renderer {
  constructor(private readonly template: Template = new ModernTemplate()) {}

  render(resume: Resume): string {
    return this.template.render(resume);
  }
}
```

Se agregaron dos barrels (`templates/index.ts` y `templates/modern/index.ts`) siguiendo la convención ya usada en el resto del proyecto (`export * from "./X"`).

El HTML generado por `ModernTemplate` no cambió: `style.css` se creó como asset preparatorio del módulo, pero no se incrusta todavía en el HTML, para no alterar la salida funcional existente.

---

# Módulos utilizados / modificados

- `HtmlRenderer` — modificado únicamente el import (ahora vía barrel `../templates`).
- `ResumeCompiler`, `ResumeValidator`, `parseMarkdown`, `PlaywrightPdfExporter`, modelos, CLI — sin modificar.

---

# Estructura creada

```
src/
  compiler/
    templates/
      index.ts

      modern/
        ModernTemplate.ts
        style.css
        index.ts
```

`src/compiler/templates/ModernTemplate.ts` (ubicación previa, RFC-009) fue eliminado al mover su contenido al nuevo módulo `modern/`.

---

# Tests

`tests/template.test.ts` se actualizó únicamente en el import de `ModernTemplate` (ahora `../src/compiler/templates/modern`), sin cambiar ninguna aserción. Sigue validando:

- `ModernTemplate` genera HTML.
- El HTML contiene el nombre, Experience y Education.
- `HtmlRenderer` delega correctamente en el `Template` recibido.
- `HtmlRenderer` con su template por defecto produce el mismo HTML que `ModernTemplate`.

`tests/unit/renderers/htmlRenderer.test.ts` no fue modificado y sigue pasando sin cambios, confirmando que la reorganización no alteró la salida HTML.

---

# Cómo agregar un nuevo template

1. Crear una carpeta autocontenida en `src/compiler/templates/` (por ejemplo `ats/`) con su propia clase (`AtsTemplate.ts` implementando `Template`), su `style.css` y su `index.ts`.
2. Re-exportarla desde `src/compiler/templates/index.ts`.
3. Pasarla explícitamente al construir `HtmlRenderer`: `new HtmlRenderer(new AtsTemplate())`.

No requiere modificar `ResumeCompiler`, `ResumeValidator`, `parseMarkdown`, `PlaywrightPdfExporter`, modelos ni CLI.

---

# Fuera de alcance (explícitamente)

- `ats/`, `classic/`, `minimal/` — quedan para RFCs futuros.
- Incrustar `style.css` dentro del HTML generado.
- Selección de template desde la CLI.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
