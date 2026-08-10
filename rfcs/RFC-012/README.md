# RFC-012 — Template Assets

## Estado

✅ Completado

---

# Objetivo

Preparar la arquitectura para que cada template sea completamente autocontenido, estableciendo una convención de carpeta `assets/` para recursos futuros (CSS, SVG, fuentes, imágenes, iconos, configuraciones), sin agregar diseño ni templates nuevos.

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

        assets/
          index.ts
```

`modern/assets/index.ts` es un barrel vacío (`export {};`) que únicamente establece el punto de entrada donde futuros recursos del template `modern` (SVG, fuentes, iconos, imágenes) se re-exportarán. No contiene lógica.

`style.css` sigue perteneciendo únicamente a `modern/` — no existe ni se crea ninguna carpeta global de estilos compartida entre templates.

`ModernTemplate` no cargaba `style.css` antes de este RFC (RFC-010 lo dejó como asset preparatorio sin uso), por lo que no había comportamiento que preservar en ese sentido; se mantiene exactamente igual.

---

# Módulos utilizados / modificados

Ninguno modificado. `ResumeCompiler`, `parseMarkdown`, `ResumeValidator`, `HtmlRenderer`, CLI, `PlaywrightPdfExporter` y `ModernTemplate` no fueron tocados.

---

# Estructura creada

```
src/
  compiler/
    templates/
      modern/
        assets/
          index.ts
```

---

# Tests

No fue necesario actualizar tests: no hubo cambios de comportamiento ni de rutas de import existentes. Los 72 tests existentes siguen pasando sin modificación.

---

# Cómo incorporará un template recursos futuros

Cada recurso (SVG, fuente, icono, imagen) se agregará como archivo dentro de `assets/` de su propio template y se re-exportará desde `assets/index.ts` (por ejemplo `export * from "./icons";`). El template consumirá esos recursos importándolos desde su propio `assets/index.ts`, sin depender de ninguna carpeta compartida entre templates — cada template permanece autocontenido.

---

# Fuera de alcance (explícitamente)

- Cargar o incrustar `style.css` en el HTML generado.
- Agregar recursos reales (SVG, fuentes, iconos, imágenes).
- `AtsTemplate`, `ClassicTemplate`, `MinimalTemplate`.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
