# RFC-007 — CLI

## Estado

✅ Completado

---

# Objetivo

Implementar la primera versión funcional de la CLI, sobre el pipeline ya terminado (`ResumeCompiler`).

Comandos soportados:

```
resume compile resume.md
resume compile resume.md -o resume.html
```

Salida: HTML únicamente. Sin PDF, sin temas, sin JSON Resume.

---

# Arquitectura

La CLI no modifica el pipeline. Es una capa de I/O sobre el único punto de entrada existente:

```
Markdown
   ↓
parseMarkdown()
   ↓
Resume
   ↓
ResumeValidator
   ↓
HtmlRenderer
   ↓
ResumeCompiler   ← único punto de entrada
   ↓
HTML
```

`src/cli/index.ts`:

1. Lee el archivo Markdown indicado desde disco.
2. Invoca `new ResumeCompiler().compile(markdown)`.
3. Sin `-o`: imprime el HTML en stdout.
4. Con `-o archivo.html`: escribe el HTML en ese archivo.
5. Si `ResumeCompiler.compile` lanza `ValidationException`, imprime todos los errores de `validationResult.errors` y termina con `process.exitCode = 1`.
6. Si el archivo no existe, imprime un mensaje amigable y termina con `process.exitCode = 1`.

La lógica está en la función exportada `runCompile(file, options)`, invocada por el comando `compile` de Commander. Se separó de `program.parse()` para poder testearla sin pasar por `process.argv` ni por `process.exit()`.

---

# Módulos utilizados

- `ResumeCompiler` — `src/compiler/ResumeCompiler.ts` (sin modificar)
- `ValidationException` — `src/errors/ValidationException.ts` (sin modificar)

Ningún otro módulo del pipeline (`parseMarkdown`, `ResumeValidator`, `HtmlRenderer`, modelos, utils) fue modificado.

---

# Estructura creada

```
src/
  cli/
    index.ts

tests/
  cli.test.ts
```

---

# Cambios fuera de `src/cli`

- `package.json`: el `bin` se renombró de `career` a `resume`, para que el binario coincida con el comando exigido por este RFC (`resume compile ...`). No se agregaron ni quitaron dependencias.

---

# Tests

- ✓ `compile` imprime el HTML en stdout cuando no se pasa `-o`
- ✓ `compile` con `-o` escribe el HTML en el archivo indicado (y no imprime en stdout)
- ✓ archivo inexistente → mensaje amigable con la ruta
- ✓ resume inválido → `process.exitCode === 1` y errores impresos
- ✓ `ResumeCompiler.compile` es invocado con el contenido del archivo

---

# Restricciones cumplidas

- Sin `any`, sin `ts-ignore`.
- Sin dependencias nuevas (se usa `commander`, ya presente, y módulos nativos `node:fs`, `node:url`).
- No se modificó `ResumeCompiler`, el Parser, el Validator, el Renderer, los modelos ni los utils.
- No se implementó PDF, temas ni JSON Resume.
- `ResumeCompiler` sigue siendo el único punto de entrada del pipeline.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe finalizar sin errores.
