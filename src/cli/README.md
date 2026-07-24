# CLI Layer

## Purpose

Entry point for the application that handles user interaction via command-line interface.

## Responsibilities

- Parse command-line arguments using Commander.js
- Handle user input/output
- Bootstrap the application (dependency injection)
- Route commands to appropriate handlers

## What Belongs Here

- Commander.js command definitions
- CLI argument parsing logic
- Input/output handling
- Application bootstrapping code
- Command handler registration

## What Must Never Belong Here

- Business logic
- Direct database/file system access
- Domain model manipulation
- Infrastructure-specific implementation details
- Application workflow orchestration (belongs in Application layer)
