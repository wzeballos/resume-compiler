Architecture Overview

The Career Compiler follows Clean Architecture principles with separate layers:

- CLI Layer: Handles user input/output
- Application Layer: Contains use cases and orchestration
- Domain Layer: Business logic and Knowledge Graph
- Infrastructure Layer: Technical implementations (loaders, generators, etc.)

Dependencies flow inward only. Inner layers have no knowledge of outer layers.
