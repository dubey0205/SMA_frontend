# `layouts/` — role-based workspace chrome

Layout components that frame each role's workspace (the app shell around routed
content). This layer exists so the presentation *frame* is decoupled from
individual feature screens.

- `roleWorkspaces.ts` — role → workspace descriptor (label, landing route,
  focus). The seam that makes the shell role-aware.

## Phase 0 status (important)
The existing shell — `components/layout/Layout.tsx`, `Header`, `Sidebar` — is
**untouched**, and `App.tsx` still wraps routes in `<Layout>`. That preserves the
UI exactly.

As screens migrate into `workspaces/<role>/` (Phase 3), a `WorkspaceLayout` here
will compose the existing `Layout` with role-specific chrome driven by
`roleWorkspaces.ts`. Nothing is swapped until a workspace is ready — so the
migration stays incremental and reversible.
