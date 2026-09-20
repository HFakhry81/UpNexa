---
name: Fanni mobile preview
description: Stable dependency and workflow requirements for the Fanni Expo artifact.
---

The Fanni Expo app uses SDK 54 and must keep Expo-managed package versions aligned with SDK 54. Its managed workflow must invoke the project-pinned pnpm through npx instead of the system pnpm, which may try to self-install another version and abort Node before Metro starts.

**Why:** The original workflow failed during pnpm self-management, while aligned Expo dependencies and the pinned command start Metro successfully.

**How to apply:** Keep `expo install --check` and `expo-doctor` clean before changing app code; use `npx --yes pnpm@9.15.4` for mobile workflow and package commands.