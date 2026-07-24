# ADR-005: Capability Model

## Status

Accepted

## Context

In the initial resume-focused approach, technologies were modeled as primary entities. However, through deeper analysis of hiring practices and career development patterns, it became clear that:

1. Recruiters and hiring managers evaluate candidates based on **capabilities** (what they can do), not just **technologies** (what tools they've used)
2. Technologies change rapidly, while capabilities represent transferable, enduring skills
3. The same capability can be demonstrated through different technologies over time
4. Career growth is better measured by capability development than technology accumulation

The initial domain model treated technologies as first-class citizens, but this made it difficult to:

- Answer questions like "Where did I develop my API integration skills?"
- Show progression in capabilities like "Technical Leadership" across different roles
- Generate resumes that highlight relevant capabilities for specific job descriptions
- Build interview preparation tools focused on competency-based questions

## Decision

We will elevate **Capabilities** to first-class entities in the Professional Knowledge Graph, with a clear relationship model where:

### Core Principle

**Capabilities are what get hired. Technologies are evidence that supports capabilities.**

### Entity Definitions

- **Capability**: A transferable, demonstrable skill or competency that provides value in professional contexts
  - Examples: Backend Development, API Integration, Authentication, Technical Leadership, Cloud Deployment, Automation, Architecture, Mentoring, Problem Solving, Database Design, DevOps, Communication, Decision Making
  - Attributes: name, description, category (technical, leadership, interpersonal, etc.), proficiency levels

- **Technology**: A specific tool, framework, language, or platform used to apply capabilities
  - Examples: Docker, MongoDB, OAuth, React, AWS, Kubernetes, Python, etc.
  - Attributes: name, description, type (language, framework, platform, tool), version history

### Relationship Model

Capabilities and technologies connect through explicit, typed relationships:

1. **Technology SUPPORTS Capability**
   - Indicates that proficiency with a technology provides evidence of a capability
   - Example: `Docker SUPPORTS Cloud Deployment`, `MongoDB SUPPORTS Database Design`, `OAuth SUPPORTS Authentication`
   - Properties: proficiency level (beginner, intermediate, expert), years of experience, context notes

2. **Experience DEMONSTRATES Capability**
   - Shows that a professional experience allowed application and growth of a capability
   - Example: `Experience at DEMO Corp DEMONSTRATES Technical Leadership`, `Project X DEMONSTRATES API Integration`
   - Properties: role, duration, specific achievements, metrics

3. **Project REQUIRES Capability**
   - Indicates that successful project completion depends on certain capabilities
   - Example: `E-commerce Platform REQUIRES Backend Development`, `Migration Initiative REQUIRES Cloud Deployment`
   - Properties: importance level (critical, important, helpful), usage context

4. **Education DEVELOPS Capability**
   - Shows formal learning that builds foundational capabilities
   - Example: `Computer Science Degree DEVELOPS Problem Solving`, `Leadership Workshop DEVELOPS Mentoring`
   - Properties: course name, institution, date, grade/score

5. **Certification VALIDATES Capability**
   - Indicates formal recognition of capability proficiency
   - Example: `AWS Solutions Architect Cert VALIDATES Cloud Deployment`, `SCRUM Master Cert VALIDATES Agile Leadership`
   - Properties: certifying body, expiration date, validation level

### Graph Structure Benefits

- **Capabilities become queryable focal points**: "Show all evidence of my API Integration skills"
- **Technology_transparency**: Changing the underlying technology doesn't lose capability evidence
- **Transferability highlighting**: Same capability demonstrated across different contexts/companies
- **Gap analysis**: Easy to see which capabilities lack sufficient evidence
- **Growth tracking**: Proficiency progression visible over time

## Consequences

### Benefits

- ✅ **Recruiter alignment**: Matches how hiring decisions are actually made
- ✅ **Technology agnosticism**: Core value remains valid despite tech stack changes
- ✅ **Rich storytelling**: Enables narratives like "Developed API Integration skills from REST to GraphQL over 5 years"
- ✅ **Interview preparation**: Natural foundation for competency-based question generation
- ✅ **Career analytics**: Enables metrics like "capability growth rate", "diversity of capability application"
- ✅ **Resume targeting**: Automatically highlight capabilities relevant to specific job descriptions
- ✅ **Portfolio richness**: Show capability application across diverse projects and contexts

### Drawbacks

- ❌ **Increased modeling complexity**: More entity types and relationship semantics to manage
- ❌ **Initial effort**: Requires defining comprehensive capability taxonomy
- ❌ **Potential over-specification**: Risk of creating too granular capability hierarchy
- ❌ **Validation challenge**: Determining objective proficiency levels for capabilities

### Implementation Notes

- Capabilities will be defined through a combination of:
  1. Predefined core capability taxonomy (extensible)
  2. User-defined custom capabilities via metadata
  3. Hierarchical organization (e.g., Technical Leadership → Team Mentoring → Code Review)
- Proficiency modeling will use:
  - Explicit levels (Novice, Competent, Proficient, Expert)
  - Evidence-based scoring (number/quality of demonstrations)
  - Context weighting (recent/relevant experience weighs more)
- The graph will prevent capability "silos" by allowing:
  - Cross-domain capability application (e.g., Problem Solving in both coding and mentoring)
  - Capability composition (e.g., API Integration = BACKEND DEVELOPMENT + NETWORKING + SECURITY)
- Future enhancement: Machine learning could suggest capability assignments based on technology usage patterns

## Related Decisions

- ADR-004: Professional Knowledge Graph (provides the graph foundation)
- ADR-006: Query Engine (enables capability-based querying)
- Future ADR: Capability Taxonomy Management (how capabilities are capabilities are capabilities defined/maintained)

## References

- [Competency Frameworks in HR](https://www.shrm.org/resourcesandtools/tools-and-samples/toolkits/pages/competencymodels.aspx)
- [Skills-Based Organizations](https://www.mckinsey.com/featured-insights/future-of-work/the-case-for-reinventing-hr-through-a-skills-based-approach)
- [IBM's SkillsBuild](https://www.ibm.com/training/skillbuild)
- [LinkedIn Skills Graph](https://economicgraph.linkedin.com/resources/linkedin-skills-graph)
