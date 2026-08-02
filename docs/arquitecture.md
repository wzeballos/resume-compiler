# Architecture

## High Level Overview

Markdown
│
▼
Parser
│
▼
Resume Model
│
▼
Validator
│
▼
Renderer
├── HTML
└── PDF

---

## Modules

### Parser

Responsabilidad:
Convertir Markdown → Resume.

No valida reglas.

---

### Resume

Modelo central compartido.

---

### Validator

Valida reglas de negocio.

---

### Renderer

Transforma Resume a distintos formatos.

Implementaciones:

- HtmlRenderer
- PdfRenderer (futuro)
