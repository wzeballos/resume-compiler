# RFC-011 — Template Selection

## Estado

✅ Completado

---

# Objetivo

Permitir seleccionar el template desde `ResumeCompiler` y la CLI, sin crear templates nuevos. Únicamente `modern` está soportado, pero la arquitectura queda lista para múltiples templates.

---

# Arquitectura

```ts
export class TemplateFactory {
  static create(name: string): Template {
    switch (name) {
      case "modern":
        return new ModernTemplate();
      default:
        throw new UnknownTemplateException(name);
    }
  }
}
```

`TemplateFactory.create(name)` es un método estático que resuelve el nombre de un template a una instancia de `Template`. Si el nombre no existe, lanza `UnknownTemplateException` (nuevo error en `src/errors/`, siguiendo el mismo patrón que `ValidationException`).

`ResumeCompiler` ahora recibe un nombre de template en el constructor (por defecto `"modern"`) y lo resuelve mediante `TemplateFactory` antes de construir el `HtmlRenderer`:

```ts
constructor(templateName: string = "modern") {
  this.validator = new ResumeValidator();
  this.renderer = new HtmlRenderer(TemplateFactory.create(templateName));
}
```

Un nombre de template inexistente hace que `new ResumeCompiler(name)` propague `UnknownTemplateException`.

La CLI agrega la opción `-t, --template <name>` al comando `compile`, con `"modern"` como valor por defecto:

```bash
resume compile cv.md --template modern
```

`runCompile` pasa `options.template ?? "modern"` al construir `ResumeCompiler`, y captura `UnknownTemplateException` de la misma forma que ya capturaba `ValidationException`: imprime el mensaje de error y termina con `process.exitCode = 1`.

---

# Módulos utilizados / modificados

- `ResumeCompiler` — modificado: constructor acepta `templateName`, delega en `TemplateFactory`.
- `src/cli/index.ts` — modificado: nueva opción `--template`, manejo de `UnknownTemplateException`.
- `ResumeValidator`, `parseMarkdown`, `HtmlRenderer`, `PlaywrightPdfExporter`, modelos — sin modificar.

---

# Estructura creada

```
src/
  compiler/
    templates/
      TemplateFactory.ts
  errors/
    UnknownTemplateException.ts

tests/
  templateFactory.test.ts
```

---

# Tests

`tests/templateFactory.test.ts`:

- `TemplateFactory.create("modern")` devuelve una instancia de `ModernTemplate`.
- `TemplateFactory.create("nonexistent")` lanza `UnknownTemplateException`.

`tests/compiler.test.ts` (tests agregados):

- `new ResumeCompiler()` usa `"modern"` por defecto (verificado mediante spy sobre `TemplateFactory.create`).
- `new ResumeCompiler("modern")` usa el nombre de template recibido.
- `new ResumeCompiler("nonexistent")` lanza `UnknownTemplateException`.

`tests/cli.test.ts` (tests agregados):

- El comando `compile` registra la opción `--template`.
- `runCompile(file, { template: "modern" })` compila correctamente.
- `runCompile(file, { template: "nonexistent" })` termina con `process.exitCode = 1` e imprime un mensaje de error.

Ningún test existente fue eliminado ni cambiado en su comportamiento; todos siguen pasando.

---

# Fuera de alcance (explícitamente)

- `AtsTemplate`, `ClassicTemplate`, `MinimalTemplate` — quedan para RFCs futuros.
- Listar templates disponibles desde la CLI.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
