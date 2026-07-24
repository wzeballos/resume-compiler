# Shared Layer

## Purpose

Contains truly shared code that doesn't belong to any specific layer but is used across multiple layers.

## Responsibilities

- Hold constants, enums, and utilities used across ALL layers
- Provide cross-cutting concerns that are genuinely shared
- Contribute to code reuse without creating dependency cycles

## What Belongs Here

- Mathematical constants
- Configuration keys used everywhere
- Truly universal utility functions (string helpers, math helpers, etc.)
- Enums used across multiple layers
- Exception classes that are truly cross-cutting
- Type definitions that are genuinely shared

## What Must Never Belong Here

- Code that belongs in a specific layer (put it there instead)
- Business logic
- Application-specific workflow code
- Infrastructure implementation details
- Domain model entities
- Application services
- Anything that creates inappropriate coupling between layers

## Note

Use this SPARSELY. If in doubt, put the code in the specific layer where it's primarily used.
If you find yourself putting too much here, reconsider your design.
