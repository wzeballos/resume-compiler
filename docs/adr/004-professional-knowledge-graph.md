# ADR-004: Professional Knowledge Graph

## Status

Accepted

## Context

The initial concept of a "Resume Model" focused narrowly on structuring data for PDF resume generation. However, deeper analysis revealed that the true value of the CareerOS repository lies not in any single output format, but in the rich interconnected professional knowledge it contains.

Limiting the internal representation to a resume-centric model would:

- Create artificial boundaries between different types of professional data
- Prevent reuse of the same data for multiple output formats (portfolio, LinkedIn, interview prep, etc.)
- Miss opportunities to leverage relationships between professional elements
- Require re-engineering when new output formats are added
- Fail to capture the networked nature of professional knowledge where everything connects to everything else

Professional experience is inherently relational: skills are applied in projects, projects happen at companies, achievements result from challenges overcome, lessons learned inform future decisions, etc. A flat object model cannot efficiently represent these connections without data duplication or complex join operations.

## Decision

We will model the internal representation as a **Professional Knowledge Graph** - a labeled property graph where:

- **Nodes** represent professional entities (people, experiences, skills, projects, companies, etc.)
- **Edges** represent meaningful relationships between those entities
- **Properties** on nodes and edges capture attributes and metadata

This graph becomes the Canonical Source of Truth for all professional knowledge in the CareerOS system. Every artifact generator (resume, portfolio, website, LinkedIn, etc.) consumes this same graph, ensuring consistency across all outputs while allowing each generator to emphasize different aspects based on its purpose.

### Graph Structure Foundation

#### Node Labels (Entity Types)

- **Person**: The professional whose career is being modeled
- **Experience**: A period of professional engagement (job, contract, freelance, volunteer)
- **Education**: Formal learning experiences (degrees, certifications, courses)
- **Project**: A discrete piece of work with defined goals and outcomes
- **Company**: Organizations where experience was gained
- **Technology**: Tools, frameworks, languages, platforms used
- **Capability**: Transferable skills and competencies (e.g., API Development, System Design, Technical Leadership)
- **Skill**: Specific, measurable abilities (more granular than capabilities)
- **Achievement**: Quantifiable outcomes or recognitions
- **Certification**: Formal validation of knowledge or skills
- **Interest**: Professional or personal interests that inform career direction
- **Principle**: Guiding beliefs or philosophies that shape decisions
- **KnowledgeArea**: Specialized domains of expertise
- **Decision**: Significant choices made in professional context
- **Challenge**: Obstacles overcome or problems solved
- **LessonLearned**: Insights gained from experience
- **InterviewStory**: Narrative prepared for behavioral interviews (STAR format)

#### Relationship Types (Edge Labels)

Relationships are typed and directional, capturing semantic meaning:

- **Person HAS_EXPERIENCE** Experience
- **Experience BELONGS_TO** Company
- **Experience OCCURRED_DURING** TimePeriod (implicit via dates)
- **Experience INVOLVES** Project
- **Experience DEMONSTRATES** Capability
- **Experience EVIDENCED_BY** Achievement
- **Experience LED_TO** LessonLearned
- **Project USES** Technology
- **Project DEVELOPS** Capability
- **Project ADDRESSES** Challenge
- **Project LED_TO** Opportunity
- **Technology SUPPORTS** Capability
- **Education CONFERS** Degree/Certification
- **Person HAS_SKILL** Skill
- **Person HAS_INTEREST** Interest
- **Person GUIDED_BY** Principle
- **Experience APPLIES** KnowledgeArea
- **LessonLearned INFORMS** FutureDecision
- **Experience PREPARES_FOR** InterviewStory
- **Skill RELATED_TO** Skill (for skill adjacency/clustering)
- **Capability ENABLES** Capability (for capability dependencies)

### Core Properties

**Node Properties** (varies by type but commonly include):

- `id`: Unique identifier (UUID)
- `name`/`title`: Primary identifier
- `description`: Detailed explanation (from markdown body)
- `createdAt`, `updatedAt`: Timestamps
- `version`: Semantic version for tracking evolution
- `source`: Origin (local file, LinkedIn import, etc.)
- `status`: draft, review, published, archived
- `visibility`: public, private, team, etc.
- `language`: Primary language (en, es, etc.)
- `priority`: For sorting/filtering (high, medium, low)
- `metadata`: JSON blob for extensible attributes

**Edge Properties** (contextual information about the relationship):

- `startDate`, `endDate`: For temporal relationships
- `role`: Specific function in the relationship
- `confidence`: Certainty level (0.0-1.0)
- `evidence`: References to supporting artifacts
- `context`: Situational details
- `metrics`: Quantitative measures where applicable

### Implementation Approach

The graph will be implemented using an in-memory data structure during execution, backed by persistent storage (likely JSON or a lightweight graph database for future versions). Key aspects:

1. **Graph Construction**:
   - Load all markdown files from CareerOS repository
   - Parse front matter and content into graph elements
   - Resolve references and deduplicate entities
   - Materialize implicit relationships from content

2. **Storage Format**:
   - Nodes: `{ id, label, properties }`
   - Edges: `{ id, from, to, label, properties }`
   - Serialized as JSON for persistence and interoperability

3. **Access Patterns**:
   - Traversal-based queries (most common)
   - Property-based lookups
   - Neighborhood explorations
   - Path finding between nodes

### Benefits of Graph Model

- **Natural Representation**: Matches how professionals actually think about their careers
- **Relationship-First**: Connections are first-class citizens, not afterthoughts
- **Eliminates Redundancy**: Entities exist once, referenced everywhere
- **Enables Discovery**: Traversal reveals non-obvious connections (e.g., "Show all projects where I used Docker AND mentored junior developers")
- **Supports Multiple Views**: Same graph can be sliced differently for resume vs. portfolio vs. interview prep
- **Future-Proof**: Adding new relationship types doesn't require schema migrations
- **Analytics-Ready**: Graph algorithms enable insights (centrality, clustering, path analysis)

### Trade-offs

**Advantages over Flat Models:**

- Superior expressiveness for complex professional narratives
- Efficient relationship traversal vs. JOIN-heavy relational queries
- Inherent support for semi-structured and evolving data
- Better alignment with human cognition of professional networks

**Challenges:**

- Increased initial complexity in graph construction and validation
- Need for identity resolution to prevent duplicate entities
- Graph algorithms can be computationally intensive
- Requires shift in thinking from tabular to graph-oriented problem solving
- Visualization and editing require specialized tools

### Future Evolution

- **Temporal Dimensions**: Track how relationships change over time (e.g., skill proficiency growth)
- **Weighted Networks**: Represent strength/frequency of associations
- **Community Detection**: Automatically identify expertise clusters or career phases
- **Recommendation Engine**: Suggest skill acquisitions based on graph proximity to goals
- **Knowledge Fusion**: Integrate external data (LinkedIn, GitHub, publications) into unified graph
- **Privacy Layers**: Generate view-specific subgraphs for different audiences (recruiters vs. peers vs. personal review)
