# Domain Layer

## Purpose

Contains the core business model and business rules - the heart of the application.

## Responsibilities

- Represent core business concepts (Person, Experience, Project, etc.)
- Enforce business rules and invariants
- Contain domain-specific validation logic
- Define the Knowledge Graph structure
- Maintain state and behavior of business objects

## What Belongs Here

- Business entity classes with behavior
- Value objects
- Domain events
- Domain services (when behavior doesn't fit entities/value objects)
- Domain exceptions
- Domain-specific validators
- Knowledge Graph nodes and relationships
- Factories for creating domain objects
- Business rules and policies

## What Must Never Belong Here

- Infrastructure concerns (database, file system, APIs)
- Framework-specific code
- Application flow control
- Presentation logic
- Configuration details
- External service integration details
