# Vendored upstream modules (verbatim, licenses kept beside each project)

User authorized integrating the real upstream code (2026-12-30). Files below
are copied unmodified from the named commits; adapter code lives in
`../vendor-bridge.mjs` and `../vendor_bridge.py`. Local only, not deployed.

| Project | Repo | Commit | License | Wired into |
|---|---|---|---|---|
| OpenMAIC | THU-MAIC/OpenMAIC | d7b831d | MIT | generation prompt loader/templates/prompt-formatters -> classroom_outline/classroom_scenes |
| DeepTutor | HKUDS/DeepTutor | 514d192 | Apache-2.0 | learning/mastery.py compute_mastery -> POST /brain/mastery |
| VisualLearning.Skill | andrewalumkal/VisualLearning.Skill | 14799af | MIT | SKILL.md -> animation generation |
| Math-To-Manim | HarleyCoops/Math-To-Manim | 22a0681 | MIT | prime/charter.py -> animation generation |
| StoryCraft | cn-vhql/StoryCraft | 89c91ec | MIT | TextGenerator._build_prompt/_parse_response -> story_text |
| OpenLingo | pretzelai/openlingo | 88b1408 | MIT | lib/srs.ts -> POST /brain/srs; chat-system prompt -> lingo_turn |

Notes: vendored `.ts` sources are kept verbatim; beside each is a `.js`
transpiled copy (types stripped only, logic unchanged) that the runtime
imports, so Node versions without type-stripping do not crash on TS syntax. StoryCraft's httpx dependency is stubbed
in the adapter (only its prompt/parse logic runs; model calls stay in
relay.mjs). Full upstream apps (Next.js/Streamlit/Manim rendering) are not
vendored; the core modules above execute at runtime.
