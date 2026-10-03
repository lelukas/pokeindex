# Commits

How to write commits in this repository. The history should read as the story of
how the app was built, so keep commits small and clear.

## Format

[Conventional Commits](https://www.conventionalcommits.org/), written in English:

```
<type>(<scope>): <subject>

<body, optional>
```

- Subject: imperative mood, lowercase, no trailing period, at most 72 characters.
  Write `add stats tab`, not `added stats tab` or `adds stats tab`.
- Scope: optional, short, lowercase. See the list below.
- Body: only when the reason is not obvious from the subject and the diff.
  Explain why, not what. Wrap at 72 characters.

## Types

| Type       | Use for                                                    |
| ---------- | ---------------------------------------------------------- |
| `feat`     | A user-visible feature                                     |
| `fix`      | A bug fix                                                  |
| `style`    | Visual or CSS adjustments with no behavior change          |
| `refactor` | Code change that neither fixes a bug nor adds a feature    |
| `perf`     | A change that improves performance                         |
| `docs`     | README, AGENTS.md, specs                                   |
| `chore`    | Tooling, dependencies, config, scaffolding                 |

## Scopes

Free-form, but prefer these for consistency: `tokens`, `styles`, `api`, `grid`,
`filters`, `modal`, `favorites`, `team`, `deps`.

## Rules

- One logical change per commit. Do not mix a feature with a refactor or a
  formatting sweep.
- The project must build (`npm run build`) at every commit.
- Never commit `src/styles/generated/`, `dist/`, `node_modules/`, `.idea/`,
  secrets, or tokens of any kind.
- Work directly on `main` with small commits. No branches or pull requests, since
  this is a solo exercise.

## Agents

- Commit only when asked.
- Before committing, show `git status` and the proposed message.
- Never push, amend, rebase, or force-push without an explicit request.

## Examples

```
chore: initial commit
feat(tokens): add design tokens and PostCSS pipeline
feat(api): fetch paginated Pokémon list
style(grid): match card spacing to the design
fix(filters): reset the page when the type changes
docs: record the favorites vs. Battle Team decision
```
