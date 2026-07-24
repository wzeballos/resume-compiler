# ADR-006: Query Engine

## Status

Accepted

## Context

As the Career Compiler evolves into a Professional Knowledge Platform, the internal Professional Knowledge Graph becomes a rich source of interconnected professional data. To unlock the full value of this graph for users and downstream applications (resume generators, portfolio builders, interview preparation tools, career analytics, etc.), we need a flexible, powerful query mechanism.

The challenge is to provide:

- An intuitive way for users to extract meaningful insights from their knowledge graph
- A reusable service that generators can leverage to create context-aware content
- An extensible foundation that allows plugins to contribute specialized query capabilities
- All while maintaining the architectural principles of loose coupling and separation of concerns

## Decision

We will implement a **Query Engine** as an infrastructure-layer service that provides programmatic access to the Professional Knowledge Graph through a well-defined interface. The Query Engine will:

1. **Accept natural language-like queries** and translate them into graph traversals
2. **Return structured results** suitable for consumption by generators and applications
3. **Be accessible through a clear interface** (IQueryEngine) that encapsulates graph complexity
4. **Support extension points** for plugins to add domain-specific query capabilities
5. **Remain implementation-agnostic** – generators depend only on the query interface, not the underlying graph technology

### Core Responsibilities

- **Query Parsing**: Convert user queries (natural language or structured) into executable graph operations
- **Graph Traversal**: Execute traversals across the Professional Knowledge Graph based on parsed queries
- **Result Shaping**: Transform raw graph results into meaningful, structured output
- **Caching**: Optimize repeated query execution for performance
- **Extension Management**: Allow plugins to register custom query handlers and vocabulary

### Key Interfaces

```
src/
├── infrastructure/
│   └── query/
│       ├── IQueryEngine.ts          # Main interface: execute(query: QueryRequest): Promise<QueryResult>
│       ├── IQueryParser.ts          # Parses query strings into query plans
│       ├── IQueryExecutor.ts        # Executes query plans against the graph
│       ├── IResultFormatter.ts      # Formats raw results for consumption
│       ├── IQueryExtensionPoint.ts  # Interface for plugin contributions
│       ├── QueryRequest.ts          # { text: string, context?: QueryContext, options?: QueryOptions }
│       ├── QueryResult.ts           # { data: any[], metadata: QueryMetadata, suggestions?: string[] }
│       └── implementations/
│           ├── NaturalLanguageQueryParser.ts
│           ├── GraphTraversalExecutor.ts
│           └── DefaultResultFormatter.ts
└── application/
    └── contracts/
        └── IQueryEngine.ts          # Re-exported for application layer consumption
```

### Query Language Design Principles

While not implementing a full query language in Version 1, we architect for:

- **Natural Language Friendly**: "projects using Docker", "examples of leadership", "OAuth experience"
- **Structured Fallback**: Support for explicit graph patterns when needed
- **Context Awareness**: Respect user context (time periods, privacy settings, active projects)
- **Progressive Disclosure**: Simple queries for beginners, advanced capabilities for power users
- **Intent Recognition**: Distinguish between exploratory queries ("show me...") vs. directive queries ("generate summary of...")

### Generator Integration Pattern

Generators will use the Query Engine to:

1. **Gather context-specific data**: "Get all backend projects from last 2 years"
2. **Find supporting evidence**: "What technologies demonstrate my API expertise?"
3. **Discover related experiences**: "Find projects where I mentored junior developers"
4. **Validate completeness**: "Do I have examples for each claimed capability?"
5. **Enrich output**: "Add relevant achievements to each experience entry"

### Plugin Extension Points

Plugins can contribute:

- **Custom Vocabulary**: Map domain terms to graph patterns ("fullstack" → [Node.js, React, Docker])
- **Specialized Queries**: "Show my career progression in fintech"
- **Result Transformers**: Format query output for specific generator needs
- **Knowledge Sources**: Integrate external data (LinkedIn, GitHub) into queryable graph
- **Domain Rules**: Apply business logic ("senior" = 5+ years + leadership evidence)

### Implementation Approach (Future)

- **Phase 1**: Basic property-based querying (find nodes with specific properties)
- **Phase 2**: Simple relationship traversal (find connected nodes via specific relationships)
- **Phase 3**: Path finding and pattern matching (complex traversals with constraints)
- **Phase 4**: Aggregation and analytics (count, group, summarize)
- **Phase 5**: Natural language processing integration

## Consequences

### Benefits

- ✅ Benefits
- ✅ **Decouples generators from graph complexity** – generators work with query results, not graph APIs
- ✅ **Enables powerful, user-friendly interactions** – natural language queries lower barrier to entry
- ✅ **Creates reusable service** – multiple consumers (CLI, GUI, API) can leverage same query capabilities
- ✅ **Supports progressive enhancement** – start simple, add sophistication over time
- ✅ **Facilitates plugin ecosystem** – clear extension points for domain-specific intelligence
- ✅ **Improves generator quality** – access to contextual, related data produces richer outputs
- ✅ **Future-proofs the architecture** – query abstraction protects against graph technology changes

### ❌ Trade-offs

- ❌ **Additional abstraction layer** – slight performance overhead vs direct graph access
- ❌ **Query language design complexity** – balancing expressiveness with usability
- ❌ **Potential for ambiguous interpretations** – natural language can be unclear
- ❌ **Development overhead** – building robust query parsing and execution takes time
- ❌ **Security considerations** – need to enforce data privacy boundaries in query results

## Implementation Notes

- The Query Engine will reside in infrastructure layer but expose a clean interface to application layer
- Initial implementation will focus on exact property matching and single-hop relationships
- Results will be returned as structured JSON for easy consumption by generators
- Query results will include provenance information (source nodes, confidence scores where applicable)
- Error handling will provide helpful feedback for query refinement
- Performance optimizations (caching, indexing) will be transparent to consumers
- The interface will remain stable even as underlying implementation evolves

## Related Decisions

- **ADR-004**: Professional Knowledge Graph provides the data structure this engine queries
- **ADR-005**: Capability Model defines key entities and relationships the query engine will leverage
- **Future ADR**: Plugin System will define how extensions register with the Query Engine

## References

- [GraphQL](https://graphql.org/) – Inspiration for declarative data fetching
- [Cypher Query Language](https://neo4j.com/developer/cypher-query-language/) – Graph query patterns
- [Elasticsearch Query DSL](https://www.elastic.co/guide/en/elasticsearch/reference/current/query-dsl.html) – Structured query concepts
- [Natural Language Interfaces to Databases](https://dl.acm.org/doi/10.1145/3394486.3403177) – NLQ research
- [RDF/SPARQL](https://www.w3.org/TR/sparql11-overview/) – Semantic web query approaches
