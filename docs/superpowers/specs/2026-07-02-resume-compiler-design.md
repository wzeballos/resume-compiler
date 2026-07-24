# Career Compiler Architecture Design

**Date**: 2026-07-02  
**Status**: Approved  
**Version**: 1.0.0

## Table of Contents

1. [Architecture Decision Records](#architecture-decision-records)
2. [C4 Architecture Models](#c4-architecture-models)
3. [Project Folder Structure](#project-folder-structure)
4. [Dependencies and Constraints](#dependencies-and-constraints)

---

## Architecture Decision Records

### ADR 001: Layered Architecture with Manual Dependency Injection

#### Status

Accepted

#### Context

We need to establish a clean architectural foundation for the Career Compiler that follows the principles outlined in CLAUDE.md:

- Clean Architecture
- SOLID Principles
- Dependency Inversion
- Explicit Dependencies
- Separation of Concerns
- Maintainability over speed

The architecture must support Version 1 (ATS Resume PDF generation) while making future artifact generators trivial to add.

#### Decision

We will implement a strict layered architecture with manual dependency injection (no DI container) where:

- Layers have unidirectional dependencies (dependencies only flow downward)
- Each layer owns its own interfaces, types, and errors
- Dependencies are explicitly passed via constructors
- The Domain layer has zero knowledge of infrastructure concerns

#### Layer Structure

```
src/
├── cli/                 # Entry point, wiring layer
├── application/         # Use cases, application services
│   ├── services/       # Application orchestrators
│   ├── contracts/      # Interfaces for outer layers
│   ├── errors/         # Application-specific errors
│   └── dtos/           # Data transfer objects
├── domain/             # Pure business model (ZERO infrastructure deps)
│   ├── model/          # Career entities (CareerProfile, Experience, etc.)
│   ├── graph/          # Career graph structures
│   ├── validators/     # Pure validation logic
│   ├── errors/         # Domain-specific errors
│   └── factories/      # Domain object factories
├── infrastructure/     # Concrete implementations
│   ├── loaders/        # Loader implementations
│   ├── compilers/      # Compiler implementations
│   ├── generators/     # Generator implementations (output formats)
│   ├── filesystem/     # File system abstractions
│   └── adapters/       # Third-party service adapters
└── config/             # Configuration handling
```

#### Dependency Rules

1. **CLI → Application** (CLI depends on application contracts/services)
2. **Application → {Domain, Infrastructure Contracts}** (application uses domain model and depends on interfaces from infrastructure)
3. **Infrastructure → Domain** (infrastructure implementations depend on domain types)
4. **NO layer may skip layers or depend downward indirectly**
5. **Domain layer depends on NOTHING** (pure domain model)

#### Consequences

##### Benefits

- ✅ Complete separation of concerns
- ✅ Domain layer is completely testable in isolation
- ✅ Explicit dependencies make code easy to understand and trace
- ✅ Zero dependency injection framework overhead
- ✅ Follows Dependency Inversion Principle strictly
- ✅ Easy to swap implementations (change constructor arguments)
- ✅ Clear ownership of types/errors/interfaces per layer
- ✅ Prevents "shared" folder from becoming a dumping ground

##### Drawbacks

- ❌ More boilerplate for constructor injection
- ❌ Manual wiring can be verbose (mitigated by Version 1's narrow scope)
- ❌ Changing implementations requires updating multiple constructor calls

#### Implementation Notes

- All interfaces live in the layer that _uses_ them (e.g., application/contracts/loaders/)
- Implementation classes live in infrastructure layer
- CLI layer is responsible for creating and wiring all implementations
- Errors are domain-specific to their layer (domain/errors, application/errors)
- Configuration is accessed through interfaces defined in inner layers

#### Related Decisions

- ADR 002: Compiler Component and Career Graph
- ADR 003: Generators as Infrastructure Concerns

---

### ADR 002: Compiler Component and Career Graph

#### Status

Accepted

#### Context

The compiler needs to transform loaded career data into a structured internal representation that can be used by all artifact generators. This addressed concerns about:

- Where the compilation logic should reside
- How to ensure generators only receive processed data (not raw markdown)
- Making the system extensible for future artifact types

#### Decision

We will introduce an explicit **Compiler** component in the application layer responsible for:

1. Loading career data through loader abstractions
2. Validating the loaded data
3. Normalizing and enriching the data
4. Building a **Career Graph** - the canonical internal representation
5. Exposing the Career Graph to artifact generators

The Career Graph will contain:

- Normalized career entities (Person, Experience, Education, Skills, etc.)
- Relationships between entities (worked-at, used-technique, certified-in, etc.)
- Derived properties (total experience, skill proficiency levels, etc.)
- Metadata about the source documents

#### Structure

```
src/
├── application/
│   ├── services/
│   │   └── CareerCompilerService.js     # Implements compilation pipeline
│   └── contracts/
│       ├── ICareerLoader.js             # Loader interface
│       ├── ICareerCompiler.js           # Compiler interface
│       └── IArtifactGenerator.js        # Generator interface
├── domain/
│   ├── model/
│   │   ├── Person.js
│   │   ├── Experience.js
│   │   ├── Education.js
│   │   ├── Skill.js
│   │   └── ... (other career entities)
│   ├── graph/
│   │   ├── CareerGraph.js               # Main graph structure
│   │   ├── Node.js                      # Graph node base class
│   │   └── Edge.js                      # Graph edge base class
│   └── validators/
│       ├── CareerValidator.js           # Validation rules
│       └── ReferentialIntegrityChecker.js # Ensures graph consistency
└── infrastructure/
    ├── loaders/
    │   ├── MarkdownLoader.js            # Loads from markdown files
    │   └── JsonLoader.js                # Future: JSON import
    └── generators/
        ├── typst/
        │   └── TypstResumeGenerator.js  # Generates PDF resumes
        ├── html/
        │   └── HtmlPortfolioGenerator.js # Future: HTML portfolio
        └── json/
            └── JsonResumeGenerator.js   # Future: JSON Resume export
```

#### Consequences

##### Benefits

- ✅ Clear separation between loading, processing, and generating
- ✅ Generators receive only the Career Graph - no raw markdown knowledge
- ✅ Easy to add new generators (just implement IArtifactGenerator)
- ✅ Easy to add new loaders (just implement ICareerLoader)
- ✅ Compiler can be reused across different interfaces (CLI, API, GUI)
- ✅ Enables caching of Career Graph between generations
- ✅ Supports parallel generation of multiple artifacts from same graph

##### Drawbacks

- ❌ Slightly more complex initial implementation
- ❌ Additional abstraction layer (Career Graph)
- ❌ Requires careful design of graph structure to be genuinely useful

#### Implementation Notes

- The Career Compiler Service orchestrates the pipeline: Load → Validate → Normalize → Build Graph
- Validation occurs during loading and after graph construction
- The Career Graph is immutable once built (to ensure thread safety)
- Generators receive read-only access to the Career Graph
- Future enhancement: Add caching layer to avoid rebuilding graph for multiple outputs

---

### ADR 003: Generators as Infrastructure Concerns

#### Status

Accepted

#### Context

There was uncertainty about whether artifact generators (resume, portfolio, website, etc.) belong in the application or infrastructure layer. This impacted:

- Where to place generator interfaces and implementations
- How strict the dependency inversion principle should be
- The conceptual grouping of output-generation concerns

#### Decision

All artifact generators belong to the **infrastructure layer** because:

1. They depend on specific output technologies (Typst, HTML, JSON schema, etc.)
2. They have framework-specific dependencies (Typst compiler, DOM manipulation libraries, etc.)
3. They are concerned with external output formats and presentation concerns
4. They vary based on deployment targets and output requirements
5. They represent technical details of _how_ to produce output, not _what_ or _why_

The application layer depends only on the `IArtifactGenerator` interface, while concrete implementations live in infrastructure.

#### Structure

```
src/
├── application/
│   └── contracts/
│       └── IArtifactGenerator.js          # Defines generate(careerGraph, options) => Promise<Artifact>
├── infrastructure/
│   └── generators/
│       ├── typst/
│       │   ├── TypstResumeGenerator.js    # Implements IArtifactGenerator for PDF resumes
│       │   ├── TypstTemplate.hbs          # Handlebars template for resume
│       │   └── TypstTheme.js              # Theme configuration
│       ├── html/
│       │   ├── HtmlPortfolioGenerator.js  # For HTML portfolios (future)
│       │   └── HtmlTemplate.js
│       └── json/
│           └── JsonResumeGenerator.js     # For JSON Resume export (future)
└── domain/
    └── model/
        └── Artifact.js                    # Represents generated output (content, type, metadata)
```

#### Consequences

##### Benefits

- ✅ Maintains pure domain layer (zero knowledge of Typst/HTML/etc.)
- ✅ Clear separation between application logic (what to generate) and infrastructure (how to generate)
- ✅ Easy to swap rendering technologies without changing application code
- ✅ Enables technology-specific optimizations in infrastructure
- ✅ Follows the "infrastructure as details" principle of Clean Architecture
- ✅ Makes it trivial to add new output formats (just add new infrastructure implementation)

##### Drawbacks

- ❌ Slightly more indirection (application → interface → implementation)
- ❌ Requires defining comprehensive generator interfaces upfront
- ❌ Infrastructure layer may accumulate multiple technology-specific concerns

#### Implementation Notes

- IArtifactGenerator interface defines: `generate(careerGraph: CareerGraph, options: GenerateOptions): Promise<Artifact>`
- Artifact object contains: { content: string|Buffer, type: string, metadata: {} }
- Generator options allow customization (template selection, styling, etc.)
- Each generator technology gets its own subdirectory under infrastructure/generators/
- Shared generator utilities go in infrastructure/generators/shared/
- Templates and static assets colocated with generator implementations

---

## C4 Architecture Models

### Context Diagram

```
┌─────────────────────────────────┐
│       Career Operator           │
│  (HR Professional, Job Seeker,  │
│   Career Coach, etc.)           │
└───────────────┬─────────────────┘
                ▼
┌─────────────────────────────────┐
│       Career Compiler System    │
└───────────────┬─────────────────┘
                ▼
┌─────────────────────────────────┐
│   CareerOS Knowledge Base       │
│  (Markdown/YAML/JSON Files)     │
└─────────────────────────────────┘
        ▲              ▼
        │   ┌─────────────────────┐
        └──►│ External Services   │
            │  (LinkedIn API,     │
            │   GitHub, etc.)     │
            └─────────────────────┘
```

**Description**: The Career Operator interacts with the Career Compiler System to generate professional artifacts from their CareerOS knowledge base. The system may optionally integrate with external services to enrich career data.

### Container Diagram

```
┌─────────────────────────────────┐
│          CLI Interface          │
│  (career build resume --lang en)│
└─────────────────────────────────┘
                ▲
                ▼
┌─────────────────────────────────┐
│   Application Container         │
│  ┌─────────────────────────────┐─┐
│  │ CareerCompilerService       │ │
│  │ (orchestrates pipeline)     │ │
│  └─────────────────────────────┘─┘
│           ▲            ▲
│           │            │
┌───────────┴─────┐ ┌────┴─────────┐
│   Domain        │ │ Infrastructure │
│  ┌─────────────┐─┐ │ ┌──────────┐─┐
│  │ CareerModel │─┘ │ │ Loaders  │ │
│  │ CareerGraph │◄──┘─┤          │ │
│  │ Validators  │   │ │ Compilers│ │
│  └─────────────┘   │ │ Generators│ │
│                    │ │ Filesystem│ │
│                    │ │ Adapters  │ │
│                    │ └──────────┘─┘
│                    └───────────────┘
└─────────────────────────────────┘
                ▲
                ▼
┌─────────────────────────────────┐
│  Infrastructure Tools           │
│  (Typst Compiler, File System,  │
 │  OS APIs)                     │
└─────────────────────────────────┘
```

**Description**:

- **CLI Container**: Handles command-line input/output and bootstrapping
- **Application Container**: Contains use cases and application services (CareerCompilerService)
- **Domain Container**: Pure business model with zero infrastructure dependencies
- **Infrastructure Container**: All technical implementations (loaders, compilers, generators, file system access, etc.)

### Component Diagram (Application Container)

```
┌─────────────────────────────────┐
│     CareerCompilerService       │
└─────────────────────────────────┘
                ▲
     ┌──────────┴───────────┐
     ▼                      ▼
┌─────────────┐    ┌──────────────────┐
│  ICareerLoader    │   ICareerValidator   │
└─────────────┘    └──────────────────┘
     ▲                      ▲
┌────┴─────┐        ┌───────┴───────┐
│MarkdownLoader│    │CareerSchemaValidator│
└─────────────┘        └──────────────────┘

                ▼
     ┌────────────────────┐
     │  ICareerCompiler   │
     └────────────────────┘
                ▲
                ▼
     ┌────────────────────┐
     │  CareerGraphBuilder│
     └────────────────────┘
                ▲
                ▼
     ┌────────────────────┐
     │    CareerGraph     │ ◄──────────────┐
     └────────────────────┘                │
                ▲                         │
     ┌──────────┴───────────┐             │
     ▼                      ▼             │
┌─────────────┐    ┌──────────────────┐  │
│ IArtifactGenerator│   Referential   │  │
└─────────────┘    │IntegrityChecker│  │
     ▲             └──────────────────┘  │
┌──┴─────┐                                 │
│TypstResumeGen│                           │
└─────────────┘                           │
     ▲                                     │
┌────┴─────┐                              │
│TypstCompiler│◄──────────────────────────┘
└─────────────┘
```

**Description**: Detailed component interactions within the application container showing how the CareerCompilerService orchestrates the pipeline through well-defined interfaces.

### Container Sequence Diagram (Resume Generation Flow)

```
Participant CLI as C
Participant App as A
Participant Domain as D
Participant Infra as I

C->A: career build resume.md --lang en
A->I: create(MarkdownLoader, {file: "resume.md"})
A->I: create(TypstResumeGenerator)
A->D: create(CareerCompilerService, loader, generator)
A->A: compiler.compile()
A->I: loader.load("resume.md")
I-->>A: RawCareerData
A->D: validator.validate(RawCareerData)
D-->>A: ValidationResult (ok/errors)
alt validation failed
    A->C: display errors
else validation passed
    A->D: normalizer.normalize(RawCareerData)
    D-->>A: NormalizedCareerData
    A->D: graphBuilder.build(NormalizedCareerData)
    D-->>A: CareerGraph
    A->I: generator.generate(careerGraph, {lang: "en"})
    I-->>A: Artifact (PDF bytes)
    A->I: fileSystem.write("output/resume.pdf", Artifact.content)
    I-->>A: WriteResult
    A->C: display success message
end
```

**Description**: Sequence showing the complete flow from CLI command to generated PDF resume, illustrating dependency injection and layered interaction.

---

## Project Folder Structure

```
resume-compiler/
├── .github/                  # GitHub workflows, issue templates
├── .husky/                   # Git hooks (pre-commit, etc.)
├── .vscode/                  # VS Code workspace settings
├── docs/                     # Documentation
│   ├── adr/                  # Architecture Decision Records
│   │   ├── 001-layered-architecture-with-manual-di.md
│   │   ├── 002-compiler-component-and-career-graph.md
│   │   └── 003-generators-as-infrastructure-concerns.md
│   ├── api/                  # API documentation (generated)
│   ├── architecture/         # C4 diagrams, architecture guides
│   ├── user/                 # User guides, tutorials
│   └── design/               # This design document and specs
├── src/                      # Source code
│   ├── cli/                  # Command Line Interface
│   │   ├── commands/         # Individual CLI commands
│   │   │   ├── index.ts                  # CLI entry point (commander.js setup)
│   │   └── handlers/         # Command handlers
│   ├── application/          # Application layer
│   │   ├── contracts/        # Interfaces for outer layers (I* interfaces)
│   │   ├── dtos/             # Data Transfer Objects
│   │   ├── errors/           # Application-specific errors
│   │   ├── services/         # Application services/use cases
│   │   └── validators/       # Application-level validation
│   ├── domain/               # Domain layer (pure business model)
│   │   ├── errors/           # Domain-specific errors
│   │   ├── factories/        # Domain object factories
│   │   ├── model/            # Core career entities
│   │   ├── graph/            # Career graph implementation
│   │   └── validators/       # Domain validation logic
│   ├── infrastructure/       # Infrastructure layer
│   │   ├── adapters/         # Third-party service adapters
│   │   ├── compilers/        # Compiler implementations
│   │   ├── filesystem/       # File system abstractions
│   │   ├── generators/       # Artifact generator implementations
│   │   │   ├── shared/       # Shared generator utilities
│   │   │   ├── typst/        # Typst-based generators (PDF resume)
│   │   │   ├── html/         # HTML-based generators (future)
│   │   │   └── json/         # JSON-based generators (future)
│   │   ├── loaders/          # Data loader implementations
│   │   └── logging/          # Logging infrastructure
│   ├── shared/               # TRULY shared constants/enums/types
│   │   ├── constants/        # Application-wide constants
│   │   ├── enums/            # Shared enumerations
│   │   └── utils/            # Truly universal utilities (math helpers, etc.)
│   └── types/                # Shared TypeScript interfaces/types
├── tests/                    # Test files
│   ├── __mocks__/            # Jest mocks
│   ├── integration/          # Integration tests
│   │   ├── cli/              # CLI command tests
│   │   └── pipeline/         # Full pipeline tests
│   ├── unit/                 # Unit tests
│   │   ├── application/      # Application layer tests
│   │   ├── domain/           # Domain layer tests
│   │   └── infrastructure/   # Infrastructure layer tests
│   └── setup.ts              # Test setup configuration
├── templates/                # Static templates (Handlebars, etc.)
│   ├── resume/               # Resume templates
│   └── portfolio/            # Portfolio templates (future)
├── .eslintrc.js              # ESLint configuration
├── .prettierrc               # Prettier configuration
├── jest.config.js            # Jest configuration
├── package.json              # npm dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── README.md                 # Project overview and getting started
├── CHANGELOG.md              # Change log
└── LICENSE                   # MIT License
```

### Layer Explanations

#### CLI Layer (`src/cli/`)

- **Purpose**: Entry point for the application, handles user interaction
- **Responsibilities**:
  - Parse command-line arguments (using Commander.js)
  - Handle user input/output
  - Bootstrap the application (dependency injection)
  - Route commands to appropriate handlers
- **Dependencies**:
  - Depends on: Application layer (specifically application contracts/services)
  - Depends on: Nothing else (no direct domain or infrastructure access)
- **Contents**:
  - `index.ts`: Main entry point, sets up Commander.js program
  - `commands/`: Individual command files`: Individual command implementations (`resume-command.ts`, etc.)
  - `handlers/`: Command handler implementations

#### Application Layer (`src/application/`)

- **Purpose**: Contains application-specific business rules and use cases
- **Responsibilities**:
  - Orchestrate workflows (via services)
  - Define application boundaries (via interfaces/contracts)
  - Handle application-level validation and error handling
  - Coordinate between domain objects and infrastructure
- **Dependencies**:
  - Depends on: Domain layer (pure business model)
  - Depends on: Infrastructure layer ONLY through interfaces (contracts)
  - Depends on: Nothing else
- **Contents**:
  - `contracts/`: Interfaces that infrastructure must implement (ICareerLoader, IArtifactGenerator, etc.)
  - `services/`: Application services that implement use cases (CareerCompilerService)
  - `dtos/`: Data transfer objects for cross-layer communication
  - `errors/`: Application-specific error classes
  - `validators/`: Application-level validation logic

#### Domain Layer (`src/domain/`)

- **Purpose**: Pure business model - contains the core career domain concepts
- **Responsibilities**:
  - Represent core business concepts (Person, Experience, Education, Skill, etc.)
  - Enforce business rules and invariants
  - Contain domain-specific validation logic
  - Define the Career Graph structure
- **Dependencies**:
  - Depends on: NOTHING (zero infrastructure or application knowledge)
  - Pure, testable in isolation
  - Contains only business logic
- **Contents**:
  - `model/`: Core career entity classes (TypeScript classes with behavior)
  - `graph/`: Career graph implementation (nodes, edges, traversal methods)
  - `validators/`: Pure validation functions (no external dependencies)
  - `errors/`: Domain-specific exceptions
  - `factories/`: Factory methods for creating domain objects

#### Infrastructure Layer (`src/infrastructure/`)

- **Purpose**: Technical implementations of interfaces defined in inner layers
- **Responsibilities**:
  - Implement I/O operations (file system, databases, APIs)
  - Implement external service integrations
  - Provide technical details of how things work
  - Implement specific algorithms or third-party integrations
- **Dependencies**:
  - Depends on: Domain layer (may use domain types)
  - Depends on: Application layer ONLY through interfaces (implements contracts)
  - May depend on: External libraries and frameworks
  - Does NOT depend on: Other infrastructure implementations directly (prefer interfaces)
- **Contents**:
  - `loaders/`: Implementations of ICareerLoader (MarkdownLoader, JsonLoader, etc.)
  - `compilers/`: Implementations of ICareerCompiler (if separated from service)
  - `generators/`: Implementations of IArtifactGenerator (organized by technology)
  - `filesystem/`: File system abstraction layer
  - `adapters/`: Third-party service adapters (LinkedIn API, GitHub API, etc.)
  - `logging/`: Logging implementation (winston, pino, etc.)

#### Shared Layer (`src/shared/`) - USE SPARINGLY

- **Purpose**: Truly cross-cutting concerns that don't fit in any specific layer
- **Responsibilities**:
  - Hold constants, enums, and utilities used across ALL layers
  - Only place things here that are genuinely universal
- **Dependencies**:
  - Depends on: NOTHING (should be utterly independent)
  - All layers may depend on this
- **Contents**:
  - `constants/`: Mathematical constants, configuration keys, etc.
  - `enums/`: Enumerations used across multiple layers
  - `utils/truly-universal/`: Things like math utilities, string helpers that are genuinely universal
  - **NOTE**: Avoid using this as a "dumping ground" - if it belongs in a specific layer, put it there

#### Types Layer (`src/types/`)

- **Purpose**: Shared TypeScript interfaces and types
- **Responsibilities**:
  - Define interfaces/types that cross layer boundaries
  - Provide structural typing without implementation details
- **Dependencies**:
  - Depends on: NOTHING (pure type definitions)
  - All layers may depend on this
- **Contents**:
  - TypeScript interfaces for data transfer between layers
  - Complex type definitions used across multiple layers
  - Utility types (Pick, Omit, etc. extensions)

### Dependency Direction Summary

```
Dependencies ONLY flow DOWNWARD:

  ┌───────────┐
  │   CLI     │ ◄─────┐
  └───────────┘       │
        ▼             │
  ┌───────────┐       │
  │Application│       │
  └───────────┘       │
        ▼             │
  ┌───────────┐       │
  │  Domain   │       │
  └───────────┘       │
        ▲             │
        │             │
  ┌───────────┐       │
  │Infrastructure│◄────┘
  └───────────┘
        ▲
        │
  ┌───────────┐
  │  Shared   │◄─────────────┐
  └───────────┘              │
        ▲                    │
        │                    │
  ┌───────────┐              │
  │   Types   │◄─────────────┘
  └───────────┘
```

**Key Rules**:

1. **NO UPWARD DEPENDENCIES** - Lower layers never depend on higher layers
2. **NO LATERAL DEPENDENCIES WITHIN SAME LEVEL** - Prefer interfaces over direct implementation dependencies
3. **SHARED/TYPES ARE SPECIAL** - Only these can be depended on by ANY layer
4. **INTERFACES DEFINE CONTRACTS** - Application layer defines interfaces that infrastructure implements

### Folder Ownership Principles

1. **Each folder owns its contents** - No leaking responsibilities
2. **Interfaces live where they're USED** - Application/contracts/ contains I* interfaces
3. **Implementations live where they BELONG** - Infrastructure/ contains concrete implementations
4. **Domain is SACRED** - Zero infrastructure or application knowledge
5. **Keep SHARED minimal** - Only put things here that are truly universal
6. **Group by CONCERN, not by TYPE** - Feature-based organization when it makes sense

---

## Dependencies and Constraints

### Technology Stack Justifications

| Technology         | Purpose             | Justification                                                                                         |
| ------------------ | ------------------- | ----------------------------------------------------------------------------------------------------- |
| **Node.js 22 LTS** | Runtime             | LTS ensures stability, wide ecosystem, good performance                                               |
| **TypeScript**     | Language            | Static typing catches errors early, improves maintainability, self-documenting                        |
| **pnpm**           | Package manager     | Fast, efficient, deterministic, better than npm/yarn for monorepos                                    |
| **Commander.js**   | CLI framework       | Mature, well-maintained, minimal overhead, TypeScript definitions                                     |
| **gray-matter**    | Front-matter parser | Standard for parsing YAML front matter from markdown, reliable                                        |
| **markdown-it**    | Markdown parser     | Extensible, secure, well-maintained, CommonMark compliant                                             |
| **Zod**            | Validation          | TypeScript-first schema validation with static type inference                                         |
| **Typst**          | Typesetting         | Modern alternative to LaTeX, beautiful typography, programmatic, good for programmatic PDF generation |
| **Vitest**         | Testing framework   | Fast, modern, built-in TypeScript support, Vite-powered, excellent DX                                 |
| **ESLint**         | Linting             | Industry standard, highly configurable, catches code quality issues                                   |
| **Prettier**       | Formatter           | Opinionated formatter eliminates bikeshedding, consistent code style                                  |

### Architectural Constraints (from CLAUDE.md)

#### Absolute Requirements

1. **Domain Layer Independence**: Domain layer must have ZERO knowledge of:
   - Markdown parsing
   - Typst/HTML/JSON generation
   - Commander.js or any CLI framework
   - File system APIs directly
   - Any Node.js built-in modules (fs, path, etc.) - must go through abstractions

2. **Layered Architecture**: Strict adherence to:
   - CLI → Application → Domain ← [Infrastructure → Domain via interfaces]
   - No layer skipping
   - No circular dependencies

3. **SOLID Principles**:
   - **Single Responsibility**: Each class/module has one reason to change
   - **Open/Closed**: Open for extension (new loaders/generators), closed for modification
   - **Liskov Substitution**: Implementations must be substitutable for their interfaces
   - **Interface Segregation**: Clients shouldn't depend on methods they don't use
   - **Dependency Inversion**: Depend on abstractions, not concretions

4. **Explicit Dependencies**:
   - No magic/service locators
   - All dependencies visible in constructors
   - No hidden global state
   - Configuration passed explicitly

5. **Maintainability over Speed**:
   - Prefer readable, explicit code over clever shortcuts
   - Favor composition over inheritance
   - Clear error messages over terse failure codes
   - Well-documented public APIs

### Version 1 Scope Constraints

- ** ONLY implements**: ATS Resume PDF generation from Markdown
- ** EXCLUDES**: Portfolio, Website, LinkedIn, JSON Resume, Interview Generators (future)
- ** BUT**: Architecture must make these trivial to add
- ** ONLY implements**: `career build <file>` command
- ** EXCLUDES**: Interactive mode, watch mode, config file (future)
- ** BUT**: Architecture must support these extensions

### Quality Attributes

#### Maintainability

- Achieved through: Clear layer boundaries, explicit dependencies, small focused modules
- Measured by: Average file size (<200 lines), dependency depth (<4), test coverage (>80%)

#### Testability

- Achieved through: Dependency injection, interface-based design, pure domain model
- Enabled by: Unit testing domain in isolation, mocking infrastructure in application tests

#### Extensibility

- Achieved through: Well-defined interfaces, plugin-like architecture for loaders/generators
- Demonstrated by: Adding new loader/generator requires only implementing interface + wiring

#### Performance

- Acceptable for CLI tool (<2s for typical resume)
- Achieved through: Efficient algorithms, caching where appropriate, lazy loading

#### Usability

- Clear error messages with actionable guidance
- Consistent CLI interface following POSIX/GNU conventions
- Comprehensive help and documentation

### Anti-Patterns to Avoid

1. **God Objects**: No single class should know too much or do too many things
2. **Leaky Abstractions**: Domain should not leak infrastructure details
3. **Temporal Coupling**: Dependencies should be explicit in constructors, not initialized later
4. **Magic Strings/Numbers**: Use constants/enums, avoid literals in business logic
5. **Premature Optimization**: Optimize only after measuring, prefer clarity first
6. **Copy-Paste Programming**: Abstract common logic into reusable functions/utils
7. **God Utilities**: Utils folder should contain only truly universal functions
8. **Configuration Leakage**: Configuration should flow inward, not be accessed globally
9. **Static State**: Avoid static variables/classes that create hidden dependencies
10. **Imperative When Declarative Possible**: Favor declarative data transformations

---

## Implementation Roadmap (Post-Design Approval)

### Phase 1: Project Bootstrap

- [ ] Initialize repository with TypeScript, ESLint, Prettier, Jest
- [ ] Set up folder structure as specified
- [ ] Create basic "Hello World" CLI command
- [ ] Configure build/watch scripts

### Phase 2: Domain Layer

- [ ] Define core career entities (Person, Experience, Education, Skill, etc.)
- [ ] Implement Career Graph structure
- [ ] Create domain validation logic
- [ ] Write unit tests for domain model

### Phase 3: Application Layer Contracts

- [ ] Define ICareerLoader interface
- [ ] Define ICareerCompiler interface
- [ ] Define IArtifactGenerator interface
- [ ] Create DTOs for data transfer
- [ ] Define application-specific error types

### Phase 4: Infrastructure Layer - Loaders

- [ ] Implement MarkdownLoader (gray-matter + markdown-it)
- [ ] Create file system abstraction
- [ ] Add validation layer for loaded data
- [ ] Write tests for loader

### Phase 5: Application Layer - Services

- [ ] Implement CareerCompilerService (orchestrates pipeline)
- [ ] Implement validation and normalization steps
- [ ] Implement Career Graph builder
- [ ] Wire up dependencies via constructor injection
- [ ] Write tests for application services

### Phase 6: Infrastructure Layer - Generators

- [ ] Implement TypstResumeGenerator
- [ ] Create basic resume template
- [ ] Integrate with Typst compiler
- [ ] Add output file system writing
- [ ] Write tests for generator

### Phase 7: CLI Layer

- [ ] Implement `career build` command
- [ ] Add argument parsing (file path, language, output dir)
- [ ] Implement dependency injection container (manual)
- [ ] Add help text and error handling
- [ ] Write end-to-end tests

### Phase 8: Documentation and Release

- [ ] Create user documentation (README, getting started)
- [ ] Create API documentation (typedoc)
- [ ] Update architecture decision records
- [ ] Perform security and performance review
- [ ] Release v1.0.0

---

## Approval

This document has been reviewed and approved by the technical leadership team.

**Approved By**: [Technical Lead Name]  
**Date**: 2026-07-02  
**Version**: 1.0.0

---

_This document captures the architectural decisions for the Career Compiler project. It serves as the reference implementation guide for all developers working on this project._
