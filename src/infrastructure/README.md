# Infrastructure Layer

## Purpose

Contains technical implementations of interfaces defined in inner layers. Handles all I/O and external concerns.

## Responsibilities

- Implement I/O operations (file system, databases, APIs)
- Provide technical details of how things work
- Implement external service integrations
- Handle environment-specific concerns
- Contain framework and tool-specific code

## What Belongs Here

- Database repositories
- File system implementations
- External service clients (LinkedIn API, GitHub API, etc.)
- Framework-specific code
- Logging implementations
- Configuration parsers
- External API adapters
- Generator implementations (Typst, HTML, JSON, etc.)
- Loader implementations (Markdown, JSON, etc.)
- Compiler implementations

## What Must Never Belong Here

- Business logic
- Domain model definitions
- Application workflow orchestration
- UI presentation logic
- Application rules or policies
