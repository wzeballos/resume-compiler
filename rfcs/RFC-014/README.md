# RFC-014 — Resume Optimization Profiles

## Estado

✅ Completado

---

# Objetivo

Introducir el concepto de **Optimization Profile**: una capa intercambiable, independiente del template, que recibe un `Resume` y devuelve un `Resume`. En este RFC no implementa ninguna regla real de optimización — únicamente prepara la arquitectura.

---

# Arquitectura

```
Resume
   │
   ▼
ProfileFactory
   │
   ▼
OptimizationProfile
   │
   ▼
Resume
   │
   ▼
HtmlRenderer
```

```ts
export interface OptimizationProfile {
  optimize(resume: Resume): Resume;
}
```

`ATSProfile` y `AIProfile` implementan `OptimizationProfile` sin ninguna regla todavía:

```ts
optimize(resume: Resume): Resume {
  return resume;
}
```

`ProfileFactory.create(name)` resuelve `"ats"` → `ATSProfile`, `"ai"` → `AIProfile`, y lanza `UnknownProfileException` para cualquier otro nombre (mismo patrón que `TemplateFactory`/`UnknownTemplateException` de RFC-011).

`ResumeCompiler` ahora acepta un segundo parámetro `profileName` (por defecto `"ats"`) y resuelve el profile en el constructor mediante `ProfileFactory`. En `compile()`, tras la validación, el `Resume` pasa por `this.profile.optimize(resume)` antes de llegar a `HtmlRenderer`:

```ts
constructor(templateName: string = "modern", profileName: string = "ats") {
  this.validator = new ResumeValidator();
  this.renderer = new HtmlRenderer(TemplateFactory.create(templateName));
  this.profile = ProfileFactory.create(profileName);
}

compile(markdown: string): string {
  const resume = parseMarkdown(markdown);
  const validationResult = this.validator.validate(resume);
  if (!validationResult.valid) {
    throw new ValidationException(validationResult);
  }
  const optimizedResume = this.profile.optimize(resume);
  return this.renderer.render(optimizedResume);
}
```

La CLI agrega `-p, --profile <name>` (por defecto `"ats"`) al comando `compile`, y captura `UnknownProfileException` de la misma forma que ya capturaba `UnknownTemplateException` y `ValidationException`:

```bash
resume compile cv.md --template modern --profile ats
resume compile cv.md --template modern --profile ai
```

---

# Módulos utilizados / modificados

- `ResumeCompiler` — modificado: acepta `profileName`, aplica `OptimizationProfile.optimize()` antes de renderizar.
- `src/cli/index.ts` — modificado: nueva opción `--profile`, manejo de `UnknownProfileException`.
- `src/errors/index.ts` — re-exporta `UnknownProfileException`.
- `Parser`, `ResumeValidator`, modelos de `Resume`, `HtmlRenderer`, `PlaywrightPdfExporter`, templates existentes (`ModernTemplate`, `AtsTemplate`) — sin modificar.

---

# Estructura creada

```
src/
  compiler/
    profiles/
      OptimizationProfile.ts
      ProfileFactory.ts

      ai/
        AIProfile.ts
        index.ts

      ats/
        ATSProfile.ts
        index.ts

  errors/
    UnknownProfileException.ts

tests/
  profileFactory.test.ts
```

---

# Tests

`tests/profileFactory.test.ts` valida:

- `ProfileFactory.create("ats")` devuelve una instancia de `ATSProfile`.
- `ProfileFactory.create("ai")` devuelve una instancia de `AIProfile`.
- `ProfileFactory.create` lanza `UnknownProfileException` para un nombre inexistente.
- `ATSProfile.optimize()` y `AIProfile.optimize()` devuelven el mismo `Resume` recibido, sin modificarlo.
- `ResumeCompiler` usa `"ats"` por defecto y el nombre de profile recibido en su constructor (verificado mediante spy sobre `ProfileFactory.create`); lanza `UnknownProfileException` para un nombre inexistente.
- La CLI registra la opción `--profile`, compila correctamente con `--profile ai`, y muestra un mensaje de error con `process.exitCode = 1` para un profile inexistente.

Ningún test existente fue modificado; los 89 tests totales pasan.

---

# Cómo se agregarán perfiles futuros

Un perfil futuro (LinkedIn, Europass, Government, etc.) se agrega como una carpeta nueva bajo `src/compiler/profiles/` con su propia clase implementando `OptimizationProfile` y su `index.ts`, registrando el nuevo caso en `ProfileFactory.create`. No requiere modificar `ResumeCompiler`, la CLI, ni ningún template — ambos ya operan por nombre de profile contra la factory, igual que ocurrió con `TemplateFactory` al agregar `AtsTemplate` en RFC-013.

---

# Fuera de alcance (explícitamente)

- Cualquier regla real de optimización dentro de `ATSProfile` o `AIProfile`.
- Perfiles adicionales (LinkedIn, Europass, Government).
- Listar profiles disponibles desde la CLI.

---

# Checklist

pnpm format

pnpm lint

pnpm test

pnpm build

Todo finalizó sin errores.
