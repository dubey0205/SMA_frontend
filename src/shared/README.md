# `shared/` — cross-cutting building blocks

Reusable, feature-agnostic code shared across `workspaces/` and `features/`.

```
shared/
  components/   // presentational components reused everywhere (buttons, tables, cards)
  hooks/        // generic hooks (useDebounce, usePagination, useTenant…)
  services/     // cross-cutting client services (not tied to one feature)
  types/        // shared types — includes tenant.ts (schoolId/campusId/academicYearId)
  utils/        // pure helpers
```

## Guidance
- If two features need the same component/hook/util, it belongs here.
- `shared/types/tenant.ts` defines the `TenantContext` the whole app sends on
  every request — the client-side half of the multi-tenant contract.
- Existing reusable components under `components/common/` will migrate here over
  time; Phase 0 leaves them in place to avoid churn.
