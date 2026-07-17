# `workspaces/` — role-first experiences

One folder per role. A workspace composes **features** into the experience that
answers *"what needs my attention today?"* for that role.

```
workspaces/
  admin/  principal/  teacher/  accountant/  librarian/  parent/  student/
```

These are the seven canonical roles (see `DECISIONS.md` D-003). Note the
product's original sketch mentioned a "reception" workspace; it is **not** a
current role, so it is intentionally omitted until the role model adds it.

## What lives here vs `features/`
- `features/<domain>/` = reusable, role-agnostic capability (attendance, fees…).
- `workspaces/<role>/` = role-specific composition + screens that arrange those
  features and route via `App.tsx`.

## Phase 0 status
Folders reserved. Screens still live under `components/` and are migrated in one
at a time (Phase 3) behind unchanged route imports, so the UI never breaks.
