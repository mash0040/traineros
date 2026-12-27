# TrainerOS — agent entry point

Before planning or editing, read **PRODUCT.md** (v1 scope, non-goals, Definition of Shipped: the boundary of what gets built), then every row that applies:

| Task touches | Read in full |
|---|---|
| API routes, auth, data access | `docs/api.md`, `docs/database.md` |
| Entities, migrations | `docs/database.md` |
| Reminders, `src/TrainerOS.Functions/` | `docs/notifications.md`, `docs/database.md` |
| `src/web/` | `docs/ui-ux.md`, `DESIGN.md` |
| Stack, dependencies, repo layout | `docs/architecture.md` |
| Azure, app settings, deploy pipeline | `docs/architecture.md`, `docs/deploy-config.md` |

If no row clearly fits, read all of `docs/` except `deploy-config.md`.

**The rule:** never invent scope not in the specs; if a spec is silent, stop and ask.

## Design Context

`docs/ui-ux.md` decides what exists and how it behaves, including the gym-floor constraints and whether v1 has motion, dark mode or a component library. `DESIGN.md` decides how it looks, including the values for anything ui-ux.md allows. Each wins in its own area. DESIGN.md may not silently reintroduce anything ui-ux.md has scoped out; that is a PRODUCT.md scope question, not a design freedom.
