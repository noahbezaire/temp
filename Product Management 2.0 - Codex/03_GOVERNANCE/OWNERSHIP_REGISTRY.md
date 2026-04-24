# Ownership Registry

This is the source of truth for file stewardship across the repo.

## Rule

Every single file in the repo must have exactly one steward. This is non-negotiable.

No file may be unassigned. No file may have a backup steward. If approval authority changes, transfer stewardship to the new steward.

## Metadata

| Field | Value |
|---|---|
| Owner | Finley Brooks |
| Status | DRAFT |
| Last Updated | 2026-04-18 |
| Approval State | Pending Review |

## Status Values

| Status | Meaning |
|---|---|
| ASSIGNED | One steward owns review. |
| TRANSFER_PENDING | Transfer not accepted yet. |
| REVIEW_STALE | Assignment or file meaning needs review. |

## Mock Six-Person Team

| Steward | Lane | Review Focus |
|---|---|---|
| Avery Chen | Strategy and positioning | Strategy, source of truth, context, references, project memory |
| Blake Rivera | Product and workflow | PM workflows, templates, process guidance, workspace patterns |
| Casey Morgan | Customer and adoption | Onboarding, rollout, pilot materials, feedback, adoption readiness |
| Drew Patel | Support and operations | Index health, supportability, operational discoverability |
| Ellis Jordan | Technical and systems | Local interface, Codex behavior, prompts, rules, technical surfaces |
| Finley Brooks | Governance and rollout | Governance process, approval rules, taxonomy, ownership changes |

## Mock Steward Load

| Steward | Assigned Files |
|---|---:|
| Avery Chen | 16 |
| Blake Rivera | 14 |
| Casey Morgan | 13 |
| Drew Patel | 7 |
| Ellis Jordan | 10 |
| Finley Brooks | 18 |

## Coverage Check

| Field | Value |
|---|---:|
| Repo Files | 78 |
| Assigned Files | 78 |
| Missing Stewards | 0 |

## Current Assignments

| File | Steward | Lane | Approval Scope | Status | Last Reviewed | Notes |
|---|---|---|---|---|---|---|
| `CHANGELOG.md` | Finley Brooks | Governance and rollout | Meaning, repo history, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROCESS/ATOMIC_TASK_GUIDELINES.md` | Blake Rivera | Product and workflow | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROCESS/IDEA_TO_PROJECT_WORKFLOW.md` | Blake Rivera | Product and workflow | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROCESS/PROJECT_DISCOVERY_INTERVIEW.md` | Blake Rivera | Product and workflow | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROCESS/PROJECT_FILE_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROJECTS/CODEX_PROJECT_OPERATING_SYSTEM.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `PROJECTS/PM_2_0.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/00_START_HERE/README_FIRST.md` | Casey Morgan | Customer and adoption | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/README.md` | Drew Patel | Support and operations | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/USE_CASE_INDEX.md` | Blake Rivera | Product and workflow | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/agents/AGENTS_TODO_LIST.md` | Ellis Jordan | Technical and systems | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/CONTEXT_FILE_TEMPLATES.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/CONTEXT_PROMOTION_CHECKLIST.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/README.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/COMPANY_CONTEXT_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/DEPARTMENT_CONTEXT_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/DOMAIN_GLOSSARY_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/INITIATIVE_CONTEXT_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/ROLE_CONTEXT_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/context/templates/TEAM_CONTEXT_TEMPLATE.md` | Avery Chen | Strategy and positioning | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/examples/EXAMPLES_TODO_LIST.md` | Ellis Jordan | Technical and systems | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/AGENT_SKILL_MAPPING.md` | Drew Patel | Support and operations | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/CONTEXT_INDEX.md` | Drew Patel | Support and operations | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/PROMPT_SNIPPET_INDEX.md` | Drew Patel | Support and operations | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/RELATIONSHIP_MAP.md` | Drew Patel | Support and operations | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/SOURCE_MATERIAL_INDEX.md` | Drew Patel | Support and operations | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/indexes/TEMPLATE_INDEX.md` | Drew Patel | Support and operations | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/prompts/PROMPT_SNIPPETS.md` | Ellis Jordan | Technical and systems | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/references/README.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/references/REFERENCE_INTAKE_CHECKLIST.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/references/SOURCE_MATERIAL_NEEDS.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/rules/CODEX_BEHAVIOR_RULES.md` | Ellis Jordan | Technical and systems | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/rules/PM_OUTPUT_QUALITY_BAR.md` | Ellis Jordan | Technical and systems | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/rules/SHARED_VS_LOCAL_OVERRIDE_RULES.md` | Ellis Jordan | Technical and systems | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/skills/SKILLS_TODO_LIST.md` | Ellis Jordan | Technical and systems | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/DECISION_LOG_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/MEETING_NOTES_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/PRD_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/RISK_REGISTER_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/STATUS_UPDATE_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/01_SHARED_CODEX/templates/TEMPLATES_TODO_LIST.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/02_PM_WORKSPACES/README.md` | Blake Rivera | Product and workflow | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/02_PM_WORKSPACES/templates/LOCAL_OVERRIDE_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/02_PM_WORKSPACES/templates/PM_WORKSPACE_TEMPLATE.md` | Blake Rivera | Product and workflow | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/CHANGE_MANAGEMENT_PROCEDURE.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/CHANGE_REQUEST_TEMPLATE.md` | Finley Brooks | Governance and rollout | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/CONTENT_STEWARDSHIP.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/FIRST_PILOT_DECISION_RECORD_TEMPLATE.md` | Finley Brooks | Governance and rollout | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/GOVERNANCE_QUICK_RULES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/INFORMATION_PLACEMENT_RULES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/OWNERSHIP_REGISTRY.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/AGENT_TYPES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/ARTIFACT_TYPES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/CONTEXT_TYPES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/GLOSSARY.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/METADATA_STANDARDS.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/NAMING_CONVENTIONS.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/03_GOVERNANCE/taxonomy/SKILL_CATEGORIES.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/DO_NOT_BUILD_YET.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/FEEDBACK_LOG.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/KNOWN_GAPS.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/MASTER_BUILDOUT_TODO_LIST.md` | Casey Morgan | Customer and adoption | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/MVP_V1_READINESS_CHECKLIST.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/PILOT_ASSUMPTIONS.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/PILOT_FEEDBACK_SYNTHESIS_TEMPLATE.md` | Casey Morgan | Customer and adoption | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/PILOT_WORKFLOW_PACKET_TEMPLATE.md` | Casey Morgan | Customer and adoption | Meaning, structure, reusable artifact shape | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/ROLLOUT_PLAN.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/logs/CHANGE_REQUEST_LOG.md` | Finley Brooks | Governance and rollout | Meaning, approval rules, governance behavior | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/logs/LOCAL_OVERRIDE_LOG.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/logs/PILOT_RUN_LOG.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/04_ROLLOUT_AND_TRAINING/logs/RETIREMENT_LOG.md` | Casey Morgan | Customer and adoption | Meaning, rollout process, adoption state | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/FILE_SUMMARIES.md` | Avery Chen | Strategy and positioning | Meaning and process guidance | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `Product Management 2.0 - Codex/MAP_OF_PM_2_0.md` | Avery Chen | Strategy and positioning | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `ROOT_LEVEL_INSTRUCTIONS_FOR_CODEX.md` | Finley Brooks | Governance and rollout | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `TODO_LIST.md` | Finley Brooks | Governance and rollout | Meaning, source of truth, ownership metadata | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `index.html` | Ellis Jordan | Technical and systems | Behavior, navigation, local UI changes | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `local_interface/server.js` | Ellis Jordan | Technical and systems | Behavior, navigation, local UI changes | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |
| `local_interface/styles.css` | Ellis Jordan | Technical and systems | Behavior, navigation, local UI changes | ASSIGNED | 2026-04-18 | Mock six-person team assignment. |

## Pending Review

| Change | Files | Steward | Status | Notes |
|---|---|---|---|---|
|  |  |  |  |  |
