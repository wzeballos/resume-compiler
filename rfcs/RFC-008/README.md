# RFC-008 — PDF Exporter

## Estado

✅ Completado

---

# Objetivo

Agregar soporte para exportar PDF a partir del HTML producido por `HtmlRenderer`, sin acoplar el proyecto directamente a un motor de generación de PDF concreto.

---

# Arquitectura

```
Markdown
   ↓
Parser
   ↓
Resume
   ↓
Validator
   ↓
HtmlRenderer
   ↓
HTML
   ↓
PdfExporter (interface)
   ↓
PlaywrightPdfExporter
   ↓
PDF
```

`PdfExporter` es una interfaz desacoplada del motor de renderizado:

```ts
export interface PdfExporter {
  export(html: string, outputPath: string): Promise<void>;
}
```

Recibe únicamente HTML y una ruta de salida — no Markdown, no `Resume`. Esto lo mantiene independiente del pipeline de compilación: cualquier HTML (producido por `HtmlRenderer` o no) puede exportarse a PDF con la misma interfaz.

`PlaywrightPdfExporter` es la única implementación concreta, usando Playwright (Chromium):

1. Lanza Chromium (`chromium.launch()`).
2. Abre una página (`browser.newPage()`).
3. Carga el HTML recibido (`page.setContent(html)`) — nunca genera HTML por su cuenta.
4. Genera el PDF (`page.pdf()`) con formato A4, `printBackground: true`, márgenes de 20mm (top/bottom) y 15mm (left/right), escribiéndolo directamente en `outputPath`.
5. Cierra el browser en un bloque `finally`, garantizando el cierre incluso si `setContent`/`pdf` lanzan una excepción.

No se modificó `HtmlRenderer`: sigue siendo la única fuente de HTML. No se modificó `ResumeCompiler`, `Parser` ni `Validator` — no fue necesario, porque `PdfExporter` no participa del pipeline de compilación en este RFC; es un módulo independiente listo para ser conectado desde la CLI en un RFC futuro.

---

# Por qué Playwright y no Puppeteer

Requisito explícito del usuario durante la implementación: usar Playwright como motor, manteniendo la arquitectura desacoplada mediante una interfaz (`PdfExporter`) en vez de una clase concreta única. Motivo: permite reemplazar el motor de PDF sin afectar a ningún otro módulo del sistema, ya que nada fuera de `src/compiler/pdf/` conoce a Playwright.

---

# Módulos utilizados

- `HtmlRenderer` — sin modificar, única fuente de HTML.
- `playwright` (nueva dependencia).

Ningún otro módulo del pipeline (`parseMarkdown`, `ResumeValidator`, `ResumeCompiler`, modelos, utils, CLI) fue modificado.

---

# Estructura creada

```
src/
  compiler/
    pdf/
      PdfExporter.ts
      PlaywrightPdfExporter.ts

tests/
  playwrightPdfExporter.test.ts
```

---

# Tests

Playwright está mockeado en su totalidad (`vi.mock("playwright", ...)`); no se lanza Chromium real ni se genera ningún PDF real durante los tests.

- ✓ `chromium.launch()` es invocado
- ✓ `browser.newPage()` es invocado
- ✓ `page.setContent(html)` es invocado con el HTML recibido
- ✓ `page.pdf()` es invocado con `format: "A4"`, `printBackground: true`, la ruta de salida y márgenes definidos
- ✓ `browser.close()` es invocado tras una exportación exitosa
- ✓ `browser.close()` es invocado también cuando `page.pdf()` lanza una excepción (y la excepción se propaga)

---

# Dependencias

Se agregó únicamente `playwright` (`^1.62.1`) como dependencia de producción. No se agregaron tipos adicionales (Playwright incluye los suyos) ni ninguna otra dependencia. Se quitó `puppeteer`, que se había agregado en un intento anterior de este mismo RFC y quedó descartado por el cambio de motor.

La descarga del binario de Chromium se omitió en este entorno (`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` al instalar), ya que los tests mockean Playwright por completo y no lo necesitan. Para exportar PDFs reales fuera de los tests, hace falta el binario de Chromium disponible (`npx playwright install chromium`).

---

# Fuera de alcance (explícitamente)

- CLI: no se modificó. La conexión de `resume compile resume.md -o resume.pdf` con `PlaywrightPdfExporter` queda para un RFC futuro.
- Sin selección de tema/formato de PDF más allá de A4.
- Sin JSON Resume.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe finalizar sin errores.
