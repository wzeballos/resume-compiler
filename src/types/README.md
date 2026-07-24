# Types Layer

## Purpose

Contains shared TypeScript interfaces and types that cross layer boundaries.

## Responsibilities

- Define interfaces/types for data transfer between layers
- Provide structural typing without implementation details
- Enable loose coupling between layers through type contracts

## What Belongs Here

- Data Transfer Object (DTO) interfaces
- Event interfaces
- Configuration interfaces
- API request/response type definitions
- Shared interface definitions
- Utility types and type aliases
- Interface definitions that cross layer boundaries

## What Must Never Belong Here

- Implementation details
- Business logic
- Class implementations (unless they are purely type-defined)
- Infrastructure-specific code
- Application-specific code
- Domain model implementations
- Anything that should reside in a specific layer's implementation
