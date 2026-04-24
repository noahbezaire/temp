# Shared Context

`context/` contains synthesized operating truth that Codex should rely on first.

Do not put raw source material here.

## Planned Context Layers

Do not create these folders until there is a useful context file to put inside them.

| Layer | Purpose | Planned Location |
| --- | --- | --- |
| Company Context | Company-wide facts, strategy, terminology, operating model, and constraints. | `company_context/` |
| Department Context | Department-level goals, priorities, stakeholders, operating model, and constraints. | `department_context/` |
| Initiative Context | Initiative-level scope, roadmap, decisions, risks, dependencies, and goals. | `initiative_context/` |
| Team Context | Team ownership, rituals, delivery practices, escalation paths, and constraints. | `team_context/` |
| Role Context | Shared PM expectations, responsibilities, quality bar, and practices. | `role_context/` |
| Domain Glossary | Durable tax, payments, compliance, operations, and system vocabulary. | `domain_glossary/` |

## Context Hierarchy

The intended hierarchy is:

1. Company
2. Department
3. Initiative
4. Team
5. Role
6. PM-specific workspace

## Context Quality Bar

Shared context is:

1. Synthesized, not raw.
2. Accurate enough for Codex to rely on.
3. Scoped to the correct layer.
4. Linked to references when useful.
5. Reviewed when it affects multiple PMs.
6. Updated when stale or superseded.

## When To Add Shared Context

Add shared context when:

1. Multiple PMs need the information.
2. Codex should rely on it repeatedly.
3. It has been summarized from a durable source or team decision.
4. It belongs to a clear context layer.

1. It is a one-off note.
2. It is personal to one PM.
3. It is raw source material.
4. It has not been checked and could mislead Codex.
5. It belongs in a project, reference, or PM workspace instead.

## Promotion From References

When raw material becomes useful:

1. Keep the source in `references/`.
2. Summarize the durable truth into the correct context layer.
3. Link back to the source when helpful.
4. Add metadata if ownership, confidence, source, or freshness matters.
