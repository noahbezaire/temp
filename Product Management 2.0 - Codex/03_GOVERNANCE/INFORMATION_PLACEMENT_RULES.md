# Information Placement Rules

## Core Rule

Put information in the narrowest place where it is still useful.

## Placement Guide

| Information | Put It Here |
|---|---|
| Company facts, strategy, broad constraints | `01_SHARED_CODEX/context/company_context/` |
| Department goals, priorities, stakeholders | `01_SHARED_CODEX/context/department_context/` |
| Initiative goals, scope, roadmap, decisions, risks | `01_SHARED_CODEX/context/initiative_context/` |
| Team ownership, rituals, delivery practices | `01_SHARED_CODEX/context/team_context/` |
| PM role expectations and quality bar | `01_SHARED_CODEX/context/role_context/` |
| Tax, payments, compliance, domain terms | `01_SHARED_CODEX/context/domain_glossary/` |
| Raw docs, transcripts, exports, policies | `01_SHARED_CODEX/references/` |
| Full workflows | `01_SHARED_CODEX/playbooks/` |
| Repeatable Codex task instructions | `01_SHARED_CODEX/skills/` |
| Agent definitions or plans | `01_SHARED_CODEX/agents/` |
| Artifact formats | `01_SHARED_CODEX/templates/` |
| Behavior and output rules | `01_SHARED_CODEX/rules/` |
| Naming, status, metadata, categories | `03_GOVERNANCE/taxonomy/` |
| Approval and ownership rules | `03_GOVERNANCE/` |
| PM-local notes, drafts, overrides | `02_PM_WORKSPACES/{PM_NAME}/` |
| Rollout, training, feedback, backlog | `04_ROLLOUT_AND_TRAINING/` |

## Context vs References

Use `context/` for reviewed truth. Use `references/` for raw source material.

Promote useful source material by summarizing the stable facts, linking the source, and placing the summary in the right context file.

## Shared vs Local

Shared files define the team baseline. PM workspaces hold local notes, drafts, and limited overrides.

## When Unsure

Choose the narrower location. Avoid shared or governance changes unless approval is clear.
