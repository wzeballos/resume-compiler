# Architecture Decision Records

---

## ADR-001

### Decisión

El parser devuelve un objeto Resume.

### Razón

Separar parsing de validación.

### Estado

Aceptado

---

## ADR-002

### Decisión

Todo renderer recibe un Resume.

### Razón

Todos los formatos comparten el mismo modelo.

### Estado

Aceptado

---

## ADR-003

### Decisión

HtmlRenderer devuelve un string HTML.

### Razón

Ese HTML podrá convertirse posteriormente a PDF.

### Estado

Aceptado

---

## ADR-004

### Decisión

No utilizar any.

### Razón

Mantener tipado fuerte en todo el proyecto.

### Estado

Aceptado
