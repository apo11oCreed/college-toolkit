---
name: conventional-commit
description: 'Generate a Conventional Commits 1.0.0 compliant commit message from staged changes or a description of changes. Use when writing a commit message, generating git commit output, or when asked to commit, stage, or summarize changes for version control.'
argument-hint: 'Brief description of the changes, or leave blank to read staged diff'
---

# Conventional Commit Message Generator

Generates commit messages that comply with the [Conventional Commits 1.0.0 specification](https://www.conventionalcommits.org/en/v1.0.0/).

## Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

## Procedure

1. **Gather context** — if a diff or file list is available (e.g. `git diff --staged`), read it. Otherwise use the argument provided.
2. **Select type** — choose exactly one from the table below based on the primary intent of the change.
3. **Determine scope** — optional noun in parentheses identifying the section of the codebase (e.g. `api`, `auth`, `models`, `ui`). Omit if the change is cross-cutting.
4. **Flag breaking changes** — append `!` after type/scope if the change breaks a public API or contract.
5. **Write the description** — imperative mood, lowercase, no trailing period, 72 chars or fewer.
6. **Add a body** — optional, one blank line after description. Explain *what* and *why*, not *how*. Wrap at 72 chars.
7. **Add footers** — optional, one blank line after body. Use `BREAKING CHANGE: <description>` for breaking changes. Use `Refs: #<issue>` to reference issues.

## Type Reference

| Type | When to use | SemVer impact |
|---|---|---|
| `feat` | New feature added to the codebase | MINOR |
| `fix` | Bug fix | PATCH |
| `docs` | Documentation only changes | none |
| `style` | Formatting, whitespace — no logic change | none |
| `refactor` | Code restructure — no feature or fix | none |
| `perf` | Performance improvement | none |
| `test` | Adding or correcting tests | none |
| `build` | Build system or dependency changes | none |
| `ci` | CI/CD pipeline changes | none |
| `chore` | Maintenance tasks (tooling, configs) | none |
| `revert` | Reverts a previous commit | none |

## Specification Rules (RFC 2119)

- Type MUST be a noun followed by `:` and a space.
- `feat` MUST be used when a new feature is introduced.
- `fix` MUST be used when a bug is patched.
- Description MUST immediately follow the `type[scope]: ` prefix.
- Body MUST begin one blank line after the description.
- Footers MUST begin one blank line after the body.
- Footer tokens MUST use `-` instead of spaces (exception: `BREAKING CHANGE`).
- Breaking changes MUST appear as `!` in the prefix, or as `BREAKING CHANGE:` in the footer, or both.
- `BREAKING CHANGE` footer MUST be uppercase.
- Type and scope are case-insensitive EXCEPT `BREAKING CHANGE` which MUST be uppercase.

## Examples

```
feat(models): add College ORM model with scorecard fields
```

```
fix(api): return 404 when college id does not exist
```

```
feat(auth)!: require API key for all admin routes

BREAKING CHANGE: unauthenticated requests to /admin now return 401.
```

```
chore(deps): bump fastapi from 0.115.5 to 0.138.1
```

```
refactor(database): extract get_db dependency into shared module

Moves session factory logic out of main.py to avoid circular imports
when routers need direct DB access during startup.

Refs: #42
```

```
revert: revert accidental deletion of social router

Refs: a3f9c12
```
