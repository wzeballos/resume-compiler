# Conventional Commits Guide

## Commit Message Format

Each commit message consists of a **header**, **body**, and **footer**. The header has a special format that includes a **type**, **scope**, and **subject**:

```
<type>(<scope>): <subject>
<BLANK LINE>
<body>
<BLANK LINE>
<footer>
```

The header is mandatory and the scope of the header is optional.

Any line of the commit message cannot be longer 100 characters! This allows the message to be easier to read on GitHub as well as in various git tools.

Footer should contain a [closing reference to an issue](https://help.github.com/articles/closing-issues-via-keywords/) if any.

Examples:

```
feat: add login functionality
fix: resolve issue with markdown parsing
docs: update getting started guide
refactor: simplify compiler service
test: add unit tests for loader
chore: update dependencies
```

## Types

Must be one of the following:

### feat

A new feature

### fix

A bug fix

### docs

Documentation only changes

### style

Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc.)

### refactor

A code change that neither fixes a bug nor adds a feature

### perf

A code change that improves performance

### test

Adding missing tests or correcting existing tests

### chore

Changes to the build process or auxiliary tools and libraries such as documentation generation

## Scope

The scope could be anything specifying place of the commit change. For example `compiler`, `loader`, `generator`, `cli`, etc.

You can use anyone specifying the place of the change (for example, `domain`, `application`, `infrastructure`, etc.)

## Subject

The subject contains succinct description of the change:

- use the imperative, present tense: "change" not "changed" nor "changes"
- don't capitalize first letter
- no dot (.) at the end

## Body

Just as in the **subject**, use the imperative, present tense: "change" not "changed" nor "changes"
The body should include the motivation for the change and contrast this with previous behavior.

## Footer

The footer should contain any information about **Breaking Changes** and is also the place to
reference GitHub issues that this commit **Closes**.

Breaking Changes should start with the word `BREAKING CHANGE:` with a space or two newlines. The rest of the commit message is then used for this.

A breaking change can be part of commits of any type.

If the changes affect issues, add:

```
Closes #123
#456
#789
```

## Examples

### Commit with description and breaking change in body

```
feat: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending other config files
```

### Commit with scope

```
feat(language-service): add Spanish language support
```

### Commit with multiple paragraphs in body

```
fix: resolve issue with nightly builds

Make sure to properly clean up temporary files after processing.
This resolves issues where disk space would be exhausted over time.

Closes #28
```

### Commit breaking change and closing issue

```
chore: drop Node 6 from testing matrix

BREAKING CHANGE: dropping Node.js 6 which hits end of life in April.
Ref: https://nodejs.org/en/blog/status/
Closes #311
```

### Commit with multiple issues

```
fix: resolve several issues with timing

* fix timer initialization
* remove broken delay
* make interval configurable

Closes #123 #284 #421
```

## Revert

If the commit reverts a previous commit, it should begin with `revert:`, followed by the header of the reverted commit. In the body it should say: `This reverts commit <hash>.`, where the hash is the SHA of the commit being reverted.

For example:

```
revert: feat: allow provided config object to extend other configs

This reverts commit 667ecc1654a317a13331b17617d973392f415f02.
```

## Why Use Conventional Commits?

- Automatically generating CHANGELOGs
- Automatically determining a semantic version bump (based on the types of commits landed)
- Communicating the nature of changes to teammates, the public, and other stakeholders
- Triggering build and publish processes
- Making it easier for people to contribute to your projects by allowing them to explore a more structured commit history

## Implementation

This project uses standard-version or similar tooling to:

1. Analyze commit messages
2. Determine the next version number (semantic version bump)
3. Generate a changelog
4. Create a git tag
5. Create a GitHub release

## Enforcement

Commit messages are validated via commitlint using husky git hooks. Non-conforming commits will be rejected.

To bypass verification (use with caution):

```
git commit --no-verify
```

However, this should be avoided except in emergency situations.

## Frequently Asked Questions

**Q: What type should I use for refactoring that also fixes a bug?**
A: If the primary purpose is bug fixing, use `fix`. If it's primarily code improvement without behavior change, use `refactor`. When in doubt, prioritize the bug fix aspect.

**Q: How do I handle changes that span multiple types?**
A: Use the primary intent of the change. If you're adding a feature while fixing a bug in the same area, and the feature is the main purpose, use `feat`. You can mention the bug fix in the body.

**Q: What if my change doesn't fit any type?**
A: Most changes will fit one of the types. If you genuinely have a change that doesn't fit, use `chore` as a fallback, but consider if you're missing something in your analysis.

**Q: How long can the subject line be?**
A: Try to keep it under 50 characters for readability, but the hard limit is 100 characters for the entire line including type, scope, and subject.

**Q: Should I include issue numbers in the subject?**
A: Generally no - issue numbers belong in the footer. The subject should describe what changed, not reference tracking items.

**Q: How do I handle work-in-progress commits?**
A: Avoid pushing WIP commits to shared branches. If you must, use `wip:` prefix but squash them away before creating a PR.

**Q: What about merge commits?**
A: Merge commits should generally not be modified. They automatically include information about the merged branches.

**Q: How strict should we be about the format?**
A: Fairly strict - the automated tooling depends on this format to generate accurate changelogs and version bumps. However, trivial violations (like extra whitespace) can usually be fixed with --fix flags.

## Examples by Layer

### CLI Layer

```
feat(cli): add --watch flag to dev command
fix(cli): resolve command not found error when no args provided
docs(cli): update command usage examples
```

### Application Layer

```
feat(application): add career graph builder service
fix(application): resolve circular dependency in compiler service
refactor(application): extract validation logic to separate validator to its own class
```

### Domain Layer

```
feat(domain): add Capability entity to knowledge graph model
fix(domain): resolve issue with circular reference detection
perf(domain): optimize graph traversal algorithm
```

### Infrastructure Layer

```
feat(infrastructure): add markdown loader implementation
fix(infrastructure): resolve file encoding issue on Windows
refactor(infrastructure): extract file system adapter interface
```

### Shared Code

```
feat(shared): add universal string helper utilities
fix(shared): resolve null pointer issue in enum helper
```

## Summary

Consistent commit messages make project history readable and useful. They enable automated tooling and help maintainers, contributors, and users understand what changed and why. By following these guidelines, we ensure that our project history remains a valuable asset rather than a liability.
