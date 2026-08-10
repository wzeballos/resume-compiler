# AI Context

## Proyecto

Career Compiler es un compilador de currículums escrito en TypeScript.

Su objetivo es transformar un archivo Markdown estructurado en distintos formatos de salida como HTML y PDF.

El proyecto sigue una arquitectura modular basada en RFCs.

---

## Estado actual

Repositorio:
https://github.com/wzeballos/resume-compiler

Estado:

RFC-001 ✅ Bootstrap

RFC-002 ✅ Markdown Parser

RFC-003 ✅ HTML Renderer

RFC-004 ✅ Resume Validator

RFC-005 ✅ Compiler Pipeline (ResumeCompiler)

RFC-007 ✅ CLI (`resume compile <file> [-o output.html]`)

RFC-008 ✅ PDF Exporter (`PdfExporter` / `PlaywrightPdfExporter`, HTML → PDF)

RFC-009 ✅ Template System (`Template` / `ModernTemplate`, `HtmlRenderer` delega el layout)

RFC-010 ✅ Modular Template Architecture (`ModernTemplate` reorganizado como módulo autocontenido en `templates/modern/`)

RFC-011 ✅ Template Selection (`TemplateFactory`, `ResumeCompiler`/CLI aceptan `--template`, `UnknownTemplateException`)

RFC-012 ✅ Template Assets (convención `assets/` por template para recursos futuros)

RFC-013 ✅ ATS Template (`AtsTemplate`, registrado en `TemplateFactory` como `"ats"`)

RFC-014 ✅ Resume Optimization Profiles (`OptimizationProfile`, `ProfileFactory`, `ResumeCompiler`/CLI aceptan `--profile`, sin reglas todavía)

---

## Arquitectura

Markdown

↓

Parser

↓

Resume Model

↓

Validator

↓

Renderer

↓

Output

---

## Objetivos

- Clean Architecture
- TypeScript Strict
- Test Driven Development
- Interfaces antes que implementaciones
- Sin dependencias innecesarias
- Código reutilizable

---

## Convenciones

Siempre:

- pnpm
- ESLint
- Prettier
- Vitest

Antes de terminar cualquier RFC ejecutar:

pnpm format

pnpm lint

pnpm test

pnpm build

Todo debe quedar en verde.

---

## Cómo trabajamos

Cada funcionalidad nueva comienza creando un RFC.

Cada RFC debe incluir:

Objetivo

Alcance

Arquitectura

Casos borde

Tests

Implementación

Checklist final

No se implementan funcionalidades fuera de un RFC aprobado.

---

## Estructura principal

src/

compiler/

parser/

renderer/

validator/

models/

errors/

utils/

---

## IA

Este proyecto puede ser trabajado por distintas IAs.

Antes de modificar código siempre leer:

docs/

ai-context.md

roadmap.md

architecture.md

decisions.md

RFC correspondiente

No modificar componentes fuera del RFC activo.
