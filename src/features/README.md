# `features/` — feature-first, role-agnostic capabilities

One folder per business capability. A feature owns its screens, components,
hooks, and its **service** (the API/mock seam) for that domain — independent of
which role uses it.

```
features/
  attendance/  fees/  students/  communication/  academics/  admission/
```

Suggested internal shape (adopted as each feature is migrated):
```
<feature>/
  components/     // feature-specific UI
  hooks/          // feature state/data hooks (call the service)
  <feature>.service.ts  // or re-export from src/services
  types.ts
  index.ts
```

## Rules
- Features talk to data ONLY through services (`src/services/`), never `fetch`
  or inline mock arrays. This is what removes business/data logic from the UI.
- Cross-feature composition happens in `workspaces/`, not by features importing
  each other's internals.

## Phase 0 status
Folders reserved. `src/services/students.service.ts` is the reference service.
Migration is incremental (Phase 2 wires the first screen; Phase 3 rolls out the
rest), keeping the build green throughout.
