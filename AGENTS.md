<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## PathIQ project rules

- All interface text is bilingual `[Malay, English]` tuples read through `useLang()` (`src/lib/i18n.ts`); never hardcode single-language UI strings. Why: the language toggle must cover every screen.
- Questionnaires, personalities, pathways and their scoring rules live as data in `src/data/`; scoring is pure functions in `src/lib/scoring.ts` covered by `src/test/scoring.test.ts`. Why: the recommendation model must stay configurable and testable without touching UI.
- Session state (answers, marks, chat, cached analysis) lives only in the `src/lib/store.ts` external store persisted to localStorage; there is no backend database or account. Why: anonymous exhibition use and minimal data from minors.
- AI calls go through server functions in `src/lib/ai.functions.ts`, which return `{ ok: false }` on failure so the client falls back to the rule-based engine in `src/lib/analysis.ts` and labels the result as rule-based. Why: the app must work, honestly labelled, when AI is unavailable.
- The AI only explains the deterministic recommendation results it is given; it never ranks or scores pathways. Why: scores must stay transparent and reproducible.
- Character art is generated SVG in `src/assets/characters/<code>.svg`, rendered only via `src/components/Character.tsx`. Why: one reusable local asset set, no emojis or remote images.
- Charts that appear on the printable report use the `fixedWidth` prop of `src/components/Charts.tsx`. Why: responsive charts mis-size when the page is printed.
