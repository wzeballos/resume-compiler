# RFC-013 — ATS Template

## Estado

✅ Completado

---

# Objetivo

Implementar el primer template alternativo a `modern`: `ats`, optimizado para Applicant Tracking Systems, sin modificar la arquitectura existente.

---

# Arquitectura

```
src/
  compiler/
    templates/
      ats/
        AtsTemplate.ts
        style.css
        assets/
          index.ts
        index.ts
```

`AtsTemplate` implementa `Template` siguiendo la misma convención de módulo autocontenido establecida en RFC-010/RFC-012 (`ModernTemplate.ts` + `style.css` + `assets/index.ts` vacío + barrel `index.ts`).

`TemplateFactory` registra el nuevo template:

```ts
switch (name) {
  case "modern":
    return new ModernTemplate();
  case "ats":
    return new AtsTemplate();
  default:
    throw new UnknownTemplateException(name);
}
```

`HtmlRenderer`, `ResumeCompiler` y la CLI no requirieron ningún cambio: ya operaban por nombre de template contra `TemplateFactory` desde RFC-011, así que `resume compile cv.md --template ats` funciona sin tocar ninguno de los tres.

---

# Diseño de AtsTemplate

Genera HTML optimizado para ATS:

- Layout de una sola columna (flujo normal del documento, sin CSS grid/flex/floats).
- Sin tablas.
- Sin iconos, imágenes ni SVG — solo texto.
- HTML semántico: `<main>`, `<header>`, `<section>` por bloque de contenido.
- Encabezados simples: únicamente `h1` (nombre), `h2` (secciones) y `h3` (entradas individuales, combinando puesto/empresa o título/institución en un solo encabezado, p. ej. `Senior Engineer — Acme Corp`) — sin `h4`.
- `style.css` con CSS mínimo (tipografía y una regla `@page { size: A4; margin: ... }` para impresión), creado como asset del módulo sin incrustarse en el HTML, siguiendo la misma convención que `ModernTemplate` desde RFC-010.

---

# Módulos utilizados / modificados

- `TemplateFactory` — modificado únicamente para registrar `"ats"`.
- `src/compiler/templates/index.ts` — modificado para re-exportar el nuevo módulo `ats`.
- `ResumeCompiler`, `HtmlRenderer`, CLI — sin modificar.

---

# Estructura creada

```
src/
  compiler/
    templates/
      ats/
        AtsTemplate.ts
        style.css
        assets/
          index.ts
        index.ts

tests/
  atsTemplate.test.ts
```

---

# Tests

`tests/atsTemplate.test.ts` valida:

- `AtsTemplate` genera HTML válido (`<!DOCTYPE html>`).
- El HTML contiene Summary.
- El HTML contiene Experience.
- El HTML contiene Education.
- `TemplateFactory.create("ats")` devuelve una instancia de `AtsTemplate`.
- `HtmlRenderer` funciona correctamente con un `AtsTemplate` inyectado.

Ningún test existente fue modificado; los 78 tests totales pasan.

---

# Fuera de alcance (explícitamente)

- `ClassicTemplate`, `MinimalTemplate`.
- Incrustar `style.css` en el HTML generado.
- Listar templates disponibles desde la CLI.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
