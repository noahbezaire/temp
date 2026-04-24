# Governance Quick Rules

Use this file for the short version of PM 2.0 governance.

## The 80/20 Rules

1. You can edit your own PM workspace.
2. You cannot edit another PM's workspace.
3. Shared context changes need approval.
4. Governance changes need approval.
5. Every repo file must have exactly one steward responsible for meaningful change approval.
6. Do not use backup stewards; transfer stewardship when responsibility needs to move.
7. Raw source material goes in `01_SHARED_CODEX/references/`.
8. Synthesized truth goes in `01_SHARED_CODEX/context/`.
9. PM-specific information goes in `02_PM_WORKSPACES/{PM_NAME}/`.

## Approval Required

Get approval before changing:

1. Shared context
2. Shared templates
3. Shared rules
4. Shared skills
5. Shared agents
6. Governance files
7. Taxonomy files
8. Stewardship assignments

## Approval Not Required

Approval is not required when:

1. You are editing your own PM workspace.
2. The change only affects your local notes or drafts.
3. The change does not affect shared or governance behavior.
4. The change is clearly mechanical and does not alter meaning.

## Stewardship

Use `CONTENT_STEWARDSHIP.md` for the full policy and `OWNERSHIP_REGISTRY.md` for the source of truth on who approves meaningful changes to each repo file.

## If A Local Override Becomes Useful

1. Keep the local version in the PM workspace.
2. Propose a shared version with `CHANGE_REQUEST_TEMPLATE.md`.
3. Use the change management procedure before moving it into shared materials.
