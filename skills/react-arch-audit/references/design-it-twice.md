# Design It Twice (Parallel Interface Exploration)

When deepening a high-leverage React/TypeScript module — such as a shared UI primitive, complex form hook, state machine, or feature slice seam — your first interface idea is rarely the best. Explore multiple radically different interfaces in parallel before committing.

Uses the vocabulary in [deep-modules-and-seams.md](../../react-architecture/references/deep-modules-and-seams.md): **module**, **interface**, **implementation**, **depth**, **seam**, **adapter**, **leverage**, **locality**.

## Process

### 1. Frame the Problem Space

Before spawning sub-agents, write a short user-facing framing for the chosen candidate:
- **Constraints:** Invariants, ordering rules, error modes, legacy parity, or project rules any new interface must satisfy.
- **Dependencies:** Which category each dependency falls into (`in-process`, `local-substitutable`, `remote-owned`, `true external`).
- **Rough sketch:** A minimal illustrative code snippet purely to ground the constraints (not a final proposal).

Share this framing with the user and immediately launch Step 2 so the user can review the constraints while sub-agents run in parallel.

### 2. Spawn 3+ Parallel Sub-Agents

Launch 3–4 sub-agents in parallel with fresh context windows. Pass each agent a technical brief (involved files, coupling details, dependency category, project rules/glossary, what sits behind the seam) plus a **distinct design constraint**:

- **Agent 1 (Minimal surface):** *"Minimize the interface to 1–3 entry points (or minimal props/hook return fields). Maximize leverage per unit of interface."*
- **Agent 2 (High flexibility):** *"Maximize composability and extensibility (slots, compound components, strategy/adapter hooks) for multiple callers."*
- **Agent 3 (Common-caller ergonomics):** *"Optimize for the 80% caller — make the default usage trivial with sensible defaults and zero boilerplate."*
- **Agent 4 (Ports & Adapters — when remote/external deps exist):** *"Design around explicit ports and adapters at the seam (production transport + in-memory test adapter)."*

Each sub-agent must return:
1. **Interface:** Types/signatures/props **plus** invariants, ordering constraints, and error modes.
2. **Caller usage example:** Concrete React/TS snippet showing how a real screen or caller uses it.
3. **Hidden implementation:** What complexity stays behind the seam (and what internal seams remain private).
4. **Dependency & test strategy:** Adapter setup and which old shallow tests are replaced.
5. **Trade-offs:** Where leverage and locality are strong, and where friction remains.

### 3. Present, Compare & Recommend

1. Present each design sequentially so the user can evaluate it clearly.
2. Compare all designs directly on **depth** (leverage at the interface), **locality** (where future changes concentrate), and **seam placement** (whether tests and callers cross the same seam).
3. Give **one opinionated recommendation** — pick the strongest design (or a concrete hybrid combining specific strengths) and explain why. Do not stop at a neutral menu.
