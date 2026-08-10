# Roadmap

## Completado

- RFC-001 Bootstrap
- RFC-002 Markdown Parser
- RFC-003 HTML Renderer
- RFC-004 Validator
- RFC-005 Compiler Pipeline
- RFC-007 CLI
- RFC-008 PDF Exporter (Playwright, HTML → PDF)
- RFC-009 Template System (`Template` / `ModernTemplate`, `HtmlRenderer` desacoplado del layout)
- RFC-010 Modular Template Architecture (`ModernTemplate` reorganizado como módulo autocontenido en `templates/modern/`)
- RFC-011 Template Selection (`TemplateFactory`, `ResumeCompiler`/CLI aceptan `--template`, `UnknownTemplateException`)
- RFC-012 Template Assets (convención `assets/` por template para recursos futuros: CSS, SVG, fuentes, iconos, imágenes)
- RFC-013 ATS Template (`AtsTemplate`, registrado en `TemplateFactory` como `"ats"`)
- RFC-014 Resume Optimization Profiles (`OptimizationProfile`, `ProfileFactory`, `ATSProfile`/`AIProfile` sin reglas todavía, `ResumeCompiler`/CLI aceptan `--profile`)

## En progreso

- Ninguno

## Pendiente

- RFC-006 Cleanup (eliminar implementaciones obsoletas: `src/compiler/compiler.ts`, `src/compiler/validator/`)

- RFC-015 Templates adicionales (`ClassicTemplate`, `MinimalTemplate`)

- RFC-016 Reglas reales de optimización para `ATSProfile`/`AIProfile`

- RFC-017 Release v1
