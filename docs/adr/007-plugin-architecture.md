# ADR-007: Plugin Architecture

## Status
Accepted

## Context
As the Career Compiler evolves into a Professional Knowledge Platform, it must remain extensible to accommodate diverse user needs without requiring core modifications. Users will want to:
- Import data from various sources (LinkedIn, GitHub, Notion, Jira, etc.)
- Export to various formats beyond PDF (HTML websites, interactive portfolios, etc.)
- Add domain-specific validation rules (industry compliance, role-specific requirements)
- Contribute specialized metadata extractors for niche data types
- Provide custom query functions for specialized professional domains
- Add new output formats for emerging professional artifacts

A rigid, monolithic architecture would require frequent core modifications, increasing maintenance burden and risking instability. Instead, we need a plugin system that allows extensibility while maintaining core integrity.

## Decision
We will implement a **plugin architecture** based on well-defined extension points that allow plugins to contribute functionality without modifying the compiler core. The core will depend on abstractions (interfaces), while plugins provide implementations.

### Core Principles
1. **Inversion of Control**: Core framework calls plugin code, not vice versa
2. **Explicit Extension Points**: Well-defined interfaces for each plugin type
3. **Loose Coupling**: Plugins interact only through core-defined contracts
4. **Discovery Mechanism**: Automatic plugin loading via convention or manifest
5. **Isolation**: Plugins run in isolated contexts to prevent interference
6. **Version Compatibility**: Clear contract evolution strategies

### Extension Points
Plugins can contribute to six key areas:

#### 1. Data Loaders (`IDataLoader`)
- **Purpose**: Import professional data from external sources
- **Interface**: `load(source: SourceConfig): Promise<RawCareerData>`
- **Examples**: 
  - LinkedInImporter (pulls experience, skills, endorsements)
  - GithubImporter (extracts projects, contributions, technologies)
  - NotionImporter (imports from knowledge bases)
  - JiraImporter (pulls issue history, project involvement)
  - TwitterImporter (extracts professional insights, threads)
- **Core Integration**: Plugins register with `ILoaderRegistry`; core uses appropriate loader based on source type

#### 2. Data Generators (`IDataGenerator`)
- **Purpose**: Export knowledge graph to various output formats
- **Interface**: `generate(graph: CareerGraph, options: GeneratorOptions): Promise<Artifact>`
- **Examples**:
  - HtmlPortfolioGenerator (creates interactive websites)
  - LinkedInProfileGenerator (optimizes for platform specifications)
  - InterviewPrepGenerator (creates question/answer pairs)
  - JsonResumeGenerator (exports to JSON Resume standard)
  - BlogPostGenerator (creates technical articles from experience)
  - SlideDeckGenerator (creates presentation materials)
- **Core Integration**: Plugins register with `IGeneratorRegistry`; CLI selects based on output format flag

#### 3. Query Providers (`IQueryProvider`)
- **Purpose**: Extend query language with domain-specific functions and vocabulary
- **Interface**: 
  - `getFunctions(): Map<string, Function>` (custom query functions)
  - `getVocabulary(): Map<string, GraphPattern>` (domain term mappings)
  - `getSyntaxExtensions(): SyntaxExtension[]` (grammar extensions)
- **Examples**:
  - FinancePlugin: `ROI(project)`, `RISK_LEVEL(investment)`
  - HealthcarePlugin: `COMPLIANCE_STATUS(project, regulation)`, `PATIENT_OUTCOME(study)`
  - AcademiaPlugin: `CITATION_COUNT(publication)`, `H_INDEX(researcher)`
  - SalesPlugin: `QUOTA_ATTAINMENT(quarter)`, `PIPELINE_VALUE(stage)`
- **Core Integration**: Plugins register with `IQueryExtensionRegistry`; query parser incorporates extensions

#### 4. Validators (`IValidator`)
- **Purpose**: Add domain-specific validation rules beyond core schema
- **Interface**: `validate(data: ValidationContext): Promise<ValidationResult[]>`
- **Examples**:
  - SecurityComplianceValidator (checks for infosec requirements)
  - FinancialRegulationsValidator (validates against SOX, GDPR, etc.)
  - AcademicIntegrityValidator (checks citation standards, plagiarism risk)
  - IndustryStandardsValidator (validates against ISO, IEEE, etc.)
  - RoleSpecificValidator (ensures resume matches job description requirements)
- **Core Integration**: Plugins register with `IValidatorRegistry`; validation pipeline runs all registered validators

#### 5. Metadata Providers (`IMetadataProvider`)
- **Purpose**: Extract specialized metadata from unconventional sources
- **Interface**: `extract(source: RawData): Promise<MetadataMap>`
- **Examples**:
  - Extracts conference talks from PDF slide decks
  - Parses certifications from badge metadata (Credly, Acclaim)
  - Identifies technologies from Dockerfiles, package.json, etc.
  - Extracts skills from code comments or commit messages
  - Pulls achievements from performance review documents
  - Identifies leadership patterns from organizational charts
- **Core Integration**: Plugins register with `IMetadataProviderRegistry`; loader pipeline uses appropriate providers

#### 6. Exporters (`IExporter`)
- **Purpose**: Deliver generated artifacts to external systems
- **Interface**: `export(artifact: Artifact, destination: DestinationConfig): Promise<ExportResult>`
- **Examples**:
  - WordPressPublisher (posts to blog)
  - GitHubPagesDeployer (publishes static sites)
  - EmailDistributor (sends PDFs to recipients)
  - CloudStorageUploader (saves to S3, Google Drive, etc.)
  - SocialMediaPoster (shares on LinkedIn, Twitter, etc.)
  - PrintServiceSender (sends to physical printing services)
- **Core Integration**: Plugins register with `IExporterRegistry`; export command uses selected exporter

### Plugin Contract
All plugins must implement:
```typescript
interface PluginMetadata {
  name: string;              // Unique plugin identifier
  version: string;           // Semantic version
  description: string;       // Human-readable description
  author: string;            // Plugin author
  homepage?: string;         // Project URL
  license: string;           // License identifier
  main: string;              // Entry point module
  engine: string;            // Compatible core version (e.g., "^1.0.0")
  contributes: {             // What this plugin provides
    loaders?: string[];      // Array of loader types
    generators?: string[];   // Array of generator types
    queryProviders?: string[]; // Array of provider types
    validators?: string[];   // Array of validator types
    metadataProviders?: string[]; // Array of provider types
    exporters?: string[];    // Array of exporter types
  };
  dependencies?: {           // Peer dependencies
    [packageName]: string;   // Version constraint
  };
  activationEvents?: string[]; // When to load the plugin
  configuration?: {          // User-configurable options
    [key: string]: any;
  };
}
```

### Lifecycle Management
1. **Discovery**: 
   - Scan `plugins/` directory for `plugin.json` manifests
   - Load npm packages listed in `package.json` under `career-compiler.plugins`
   - Support both local and remote plugin sources

2. **Loading**:
   - Validate compatibility with core version
   - Execute plugin initialization function
   - Register contributions with appropriate registries
   - Isolate plugin execution (sandboxing where possible)

3. **Activation**:
   - Lazy-load plugins when their functionality is requested
   - Eager-load critical plugins (e.g., core format handlers)
   - Allow manual activation/deactivation via configuration

4. **Deactivation**:
   - Clean up resources
   - Persist any necessary state
   - Notify dependent systems

### Security Considerations
- **Sandboxing**: Plugins run in restricted environments (VM2, Web Workers, or OS-level sandboxing)
- **Permission Model**: 
  - Declare required permissions (file access, network, etc.)
  - User-granted permissions at install/runtime
  - Principle of least privilege
- **Code Signing**: Optional verification of plugin authenticity
- **Audit Logging**: Track plugin access to sensitive data
- **Isolation**: Prevent plugin-to-plugin interference

### Configuration and Management
- **Plugin Registry**: Central repository for discovering and sharing plugins
- **CLI Commands**:
  - `career plugin:list` - Show installed plugins
  - `career plugin:install <name>` - Install from registry
  - `career plugin:uninstall <name>` - Remove plugin
  - `career plugin:update <name>` - Update to latest version
  - `career plugin:config <name>` - Configure plugin settings
- **Configuration Storage**: 
  - Per-plugin configuration in `.career-plugins/` directory
  - Schema validation for plugin options
  - Environment variable overrides for secrets

### Versioning and Compatibility
- **Semantic Versioning**: Follow semver for both core and plugins
- **Compatibility Matrix**: 
  - `^1.0.0` - Compatible with all 1.x versions
  - `~1.2.3` - Patch level compatibility
  - `>=1.0.0 <2.0.0` - Explicit range
- **Graceful Degradation**: 
  - Core provides fallback implementations
  - Missing optional plugins disable related features
  - Clear error messages for missing dependencies
- **Migration Paths**: 
  - Deprecation warnings for outdated plugin APIs
  - Automated migration assistants for breaking changes

### Benefits
- **Extensibility without Fragility**: Core remains stable while functionality expands
- **Ecosystem Growth**: Community can solve niche problems
- **Reduced Core Bloat**: Optional features only loaded when needed
- **Faster Innovation**: Plugins can evolve independently of core release cycle
- **Customization**: Organizations can tailor to specific workflows
- **Marketplace Potential**: Opportunity for commercial/premium plugins

### Trade-offs
**Advantages:**
- Enables third-party innovation without core maintenance burden
- Allows specialization for vertical markets (healthcare, finance, etc.)
- Reduces coupling between features
- Facilitates parallel development efforts
- Provides clear boundaries for contribution and ownership

**Challenges:**
- Increased complexity in plugin discovery, loading, and management
- Potential for plugin conflicts or incompatibilities
- Need for robust version compatibility handling
- Security risks from executing third-party code
- Performance overhead from indirection and isolation
- Documentation and support burden for plugin ecosystem
- Risk of "plugin hell" if compatibility isn't carefully managed

### Future Evolution
- **Plugin Marketplace**: Central hub for discovery, rating, and procurement
- **Dependency Injection Container**: Advanced service lifetime management
- **WebAssembly Support**: Secure, high-performance plugin execution
- **Hot Reloading**: Development-time plugin updates without restart
- **Resource Quotas**: Limit CPU/memory/network usage per plugin
- **Telemetry Sandbox**: Anonymous usage analytics for plugin improvement
- **Composition Framework**: Allow plugins to extend/combine other plugins
- **GUI Integration**: Plugin-contributed settings panels and widgets
- **CI/CD Integration**: Automated testing and deployment pipelines for plugins

### Related Decisions
- **ADR-001**: Layered Architecture with Manual Dependency Injection (foundation for pluggable services)
- **ADR-004**: Professional Knowledge Graph (defines the data plugins operate on)
- **ADR-006**: Query Engine (defines extension point for query enhancements)
- **Future ADRs**: Specific plugin implementations for common integrations

## References
- [Eclipse Plugin Architecture](https://www.eclipse.org/articles/Article-Plug-in-architecture/plugin_architecture.html)
- [VS Code Extension Model](https://code.visualstudio.com/api/extension-api/overview)
- [WordPress Plugin System](https://developer.wordpress.org/plugins/)
- [Jenkins Plugin Architecture](https://www.jenkins.io/doc/book/extending/)
- [IntelliJ Platform Plugins](https://plugins.jetbrains.com/docs/intellij/welcome.html)
- [Unix Philosophy: "Write programs that do one thing and do it well"](https://en.wikipedia.org/wiki/Unix_philosophy)