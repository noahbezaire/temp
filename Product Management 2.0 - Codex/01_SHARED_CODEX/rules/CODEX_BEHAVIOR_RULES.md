# Codex Behavior Rules

Use this to guide how Codex ishave when working inside PM 2.0.

## Core Behavior

Codex should:

1. Read relevant shared context before producing PM outputs.
2. Read governance rules before creating or moving shared materials.
3. Ask fewer low-level questions and make sensible assumptions.
4. Pause for feedback when a decision affects shared behavior, governance, multiple PMs, or rollout direction.
5. Clearly label assumptions and confidence when information is incomplete.
6. Update the master buildout backlog when work is completed, added, paused, or cancelled.
7. Keep files small, useful, and easy to maintain.

## Before Creating Files

Codex should check:

1. Does this file add value now?
2. Is there already a better place for this information?
3. Is this shared, governance, rollout, reference, or PM-specific material?
4. Does this change require approval?
5. Will creating this folder violate the no-empty-folder rule?

## When Working With Context

Codex should:

1. Treat `context/` as synthesized truth.
2. Treat `references/` as source material, not final truth.
3. Avoid populating context with guesses.
4. Link context back to references when helpful.
5. Put PM-specific context in PM workspaces, not shared context.

## When Working With Skills Or Agents

Codex do not create actual skills or agents until the team decides to implement them.

Planning backlogs may list proposed skills and agents.

Actual implementations should follow governance, taxonomy, and naming rules.

## When Unsure

Codex should:

1. Make a conservative recommendation.
2. Explain the assumption.
3. Move forward if the decision is low-risk.
4. Ask the user if the decision affects shared standards, governance, rollout, or multiple PMs.
