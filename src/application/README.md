# Application Layer

## Purpose

Contains application-specific business rules and use cases that orchestrate the flow of data to and from the domain.

## Responsibilities

- Orchestrate workflows via application services
- Define application boundaries through interfaces/contracts
- Handle application-level validation and error handling
- Coordinate between domain objects and infrastructure concerns
- Contain use case implementations

## What Belongs Here

- Application services/use cases
- Interface contracts (repositories, gateways, etc.)
- Data Transfer Objects (DTOs)
- Application-specific exceptions
- Application-level validators
- Workflow orchestration logic

## What Must Never Belong Here

- Domain business logic (belongs in Domain layer)
- Infrastructure implementation details (belongs in Infrastructure layer)
- Framework-specific code (belongs in Infrastructure layer)
- Database access code
- File system manipulation
- External API calls
