# RFC-004 — Resume Validator

## Estado

🟡 Draft

---

# Objetivo

Implementar el módulo de validación del objeto `Resume`.

El validator será responsable de verificar todas las reglas de negocio antes de que un Resume pueda ser renderizado.

No debe modificar el objeto recibido.

Debe ser completamente independiente del Parser y del Renderer.

---

# Motivación

Actualmente el flujo es:

Markdown
↓

Parser

↓

Resume

↓

HtmlRenderer

El Parser únicamente convierte Markdown a un objeto Resume.

No valida información.

El Renderer asume que el Resume es válido.

Este RFC introduce una capa de validación entre ambos componentes.

---

# Arquitectura

Nuevo flujo:

Markdown

↓

Parser

↓

Resume

↓

ResumeValidator

↓

ValidationResult

↓

Renderer

---

# Responsabilidades

El validator debe:

- validar campos obligatorios
- validar formatos
- validar consistencia
- generar errores
- generar advertencias

No debe:

- modificar datos
- corregir datos
- renderizar información
- lanzar excepciones por errores de usuario

---

# Reglas de Validación

## Header

### Name

Obligatorio

No puede ser vacío.

---

### Email

Opcional.

Si existe:

- debe tener formato válido.

---

### Phone

Opcional.

---

### Website

Opcional.

Si existe:

- debe ser una URL válida.

---

### LinkedIn

Opcional.

Si existe:

- URL válida.

---

### GitHub

Opcional.

Si existe:

- URL válida.

---

# Summary

Opcional.

Si existe:

- no puede estar vacío.

---

# Experience

Cada experiencia debe tener:

- Company
- Position
- StartDate

EndDate es opcional.

Si existe:

EndDate >= StartDate

---

# Education

Debe contener:

Institution

Degree

StartDate

EndDate opcional.

---

# Skills

No debe haber nombres duplicados.

Years debe ser >= 0

Level permitido:

- beginner
- intermediate
- advanced
- expert

---

# Languages

Proficiency permitido:

- basic
- intermediate
- advanced
- fluent
- native

---

# Projects

URL válida.

Fechas consistentes.

---

# Certifications

Credential URL válida.

---

# Resultado esperado

El validator devolverá:

```ts
interface ValidationResult {
  valid: boolean;

  errors: ValidationError[];

  warnings: ValidationWarning[];
}
```

---

ValidationError

```ts
interface ValidationError {
  code: string;

  field: string;

  message: string;
}
```

---

ValidationWarning

```ts
interface ValidationWarning {
  code: string;

  field: string;

  message: string;
}
```

---

# Estructura esperada

src/

validator/

ResumeValidator.ts

ValidationResult.ts

ValidationError.ts

ValidationWarning.ts

tests/

validator.test.ts

---

# Casos de prueba mínimos

Debe validar:

✓ Resume válido

✓ Nombre vacío

✓ Email inválido

✓ LinkedIn inválido

✓ GitHub inválido

✓ Website inválido

✓ Experience sin Company

✓ Experience sin Position

✓ Experience sin StartDate

✓ EndDate menor que StartDate

✓ Skills duplicados

✓ Level inválido

✓ Language inválido

✓ URL de proyecto inválida

✓ Credential URL inválida

---

# Restricciones

No usar any.

No modificar Parser.

No modificar Renderer.

No modificar Resume.

Mantener TypeScript Strict.

No agregar dependencias externas salvo absoluta necesidad.

---

# Checklist

Antes de cerrar el RFC ejecutar:

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe finalizar sin errores.

Actualizar:

- roadmap.md
- project.md
- docs/ai-context.md
- rfcs/RFC-004/README.md
