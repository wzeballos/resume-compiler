# RFC-009 — Template System

## Estado

✅ Completado

---

# Objetivo

Desacoplar la presentación visual del `HtmlRenderer` mediante una abstracción `Template`, sin modificar el pipeline existente (`ResumeCompiler`, `ResumeValidator`, `parseMarkdown`, `PlaywrightPdfExporter`, modelos, CLI).

---

# Arquitectura

```
Renderer
   │
   ▼
Template
   │
   └── ModernTemplate
```

`Template` es la abstracción que encapsula layout, estructura HTML y estilos:

```ts
export interface Template {
  render(resume: Resume): string;
}
```

`HtmlRenderer` queda reducido a un delegador puro:

```ts
export class HtmlRenderer implements Renderer {
  constructor(private readonly template: Template = new ModernTemplate()) {}

  render(resume: Resume): string {
    return this.template.render(resume);
  }
}
```

Ya no contiene ninguna lógica de layout: toda la generación de HTML (header, summary, experience, education, skills, languages, projects, certifications, escape de HTML) vive ahora en `ModernTemplate`, con el mismo comportamiento exacto que tenía `HtmlRenderer` antes de este RFC.

Al tomar `ModernTemplate` como valor por defecto del parámetro del constructor, `ResumeCompiler` (que instancia `new HtmlRenderer()` sin argumentos) no requirió ningún cambio.

---

# Módulos utilizados / modificados

- `HtmlRenderer` — modificado: pasa de contener el layout a delegar en `Template`.
- `ResumeCompiler`, `ResumeValidator`, `parseMarkdown`, `PlaywrightPdfExporter`, modelos, CLI — sin modificar.

---

# Estructura creada

```
src/
  compiler/
    templates/
      Template.ts
      ModernTemplate.ts

tests/
  template.test.ts
```

---

# Tests

`tests/template.test.ts` valida:

- `ModernTemplate` genera HTML (`<!DOCTYPE html>`).
- El HTML contiene el nombre (`<h1>...</h1>`).
- El HTML contiene la sección Experience.
- El HTML contiene la sección Education.
- `HtmlRenderer` delega correctamente en el `Template` recibido (con un template falso de prueba).
- `HtmlRenderer` con su template por defecto produce exactamente el mismo HTML que `ModernTemplate` para el mismo `Resume`.

Los tests existentes de `HtmlRenderer` (`tests/unit/renderers/htmlRenderer.test.ts`) no fueron modificados y siguen pasando sin cambios, confirmando que el HTML producido es equivalente al comportamiento anterior.

---

# Cómo agregar un nuevo template

1. Crear una clase que implemente `Template` (por ejemplo `AtsTemplate.ts` en `src/compiler/templates/`).
2. Pasarla explícitamente al construir `HtmlRenderer`: `new HtmlRenderer(new AtsTemplate())`.

No requiere modificar `ResumeCompiler`, `ResumeValidator`, `parseMarkdown`, `PlaywrightPdfExporter`, modelos ni CLI.

---

# Fuera de alcance (explícitamente)

- `AtsTemplate`, `ClassicTemplate`, `MinimalTemplate` — quedan para RFCs futuros.
- Mejoras de diseño o CSS — `ModernTemplate` reproduce exactamente el HTML anterior.
- Selección de template desde la CLI.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
