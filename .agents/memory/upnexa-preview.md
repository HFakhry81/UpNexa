---
name: UpNexa preview setup
description: How the imported UpNexa web folder behaves in this workspace.
---

The imported UpNexa web folder is not present in the registered artifact list, even though it contains its own artifact metadata. Its preview therefore needs an explicit `UpNexa web` workflow using port 23251; the managed mobile workflow is unrelated.

**Why:** The normal artifact preview lookup cannot resolve `upnexa`, while the Vite site itself runs correctly when the workflow supplies `PORT=23251`.

**How to apply:** Use the project-pinned pnpm through `npx --yes pnpm@9.15.4` for install and scripts, and do not assume the web folder has a registered artifact until it appears in `listArtifacts()`.