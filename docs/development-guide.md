# Development Guide

## Setting Up Your Development Environment

1. **Prerequisites**
   - Node.js >=20.0.0
   - pnpm >=11.9.0 (recommended) or npm/yarn
   - Git

2. **Clone the Repository**

   ```bash
   git clone https://github.com/your-username/career-compiler.git
   cd career-compiler
   ```

3. **Install Dependencies**

   ```bash
   pnpm install
   ```

4. **Development Workflow**
   - Start TypeScript watcher: `pnpm dev`
   - Run tests: `pnpm test`
   - Run linting: `pnpm lint`
   - Format code: `pnpm format`

## Project Structure

```
career-compiler/
├── src/                    # Source code
│   ├── cli/               # Command-line interface
│   ├── application/       # Application layer
│   ├── domain/            # Domain layer (business logic)
│   ├── infrastructure/    # Infrastructure layer
│   ├── shared/            # Shared utilities
│   └── types/             # Shared TypeScript types
├── tests/                 # Test files
├── docs/                  # Documentation
├── .husky/               # Git hooks
├── .vscode/              # VS Code settings
└── configuration files   # package.json, tsconfig.json, etc.
```

## Coding Standards

### TypeScript

- Use strict mode (`tsconfig.json` has `"strict": true`)
- Prefer interfaces over types for object shapes
- Use type inference when possible
- Avoid `any` type; use `unknown` when type is unknown
- Prefer composition over inheritance

### Code Formatting

- Use Prettier for code formatting
- Run `pnpm format` before committing
- Pre-commit hook will automatically format staged files

### Linting

- ESLint with TypeScript plugin and Prettier integration
- Run `pnpm lint` to check for issues
- Pre-commit hook will run lint-staged

### Testing

- Write unit tests with Vitest
- Place tests alongside implementation files or in `__tests__` directories
- Aim for meaningful tests that verify behavior, not just coverage
- Run `pnpm test` to execute test suite
- Run `pnpm test -- --watch` for watch mode during development

## Git Workflow

### Branching Strategy

- `main`: Production-ready code
- `develop`: Integration branch for features
- Feature branches: `feature/description`
- Bug fix branches: `fix/description`
- Release branches: `release/vX.Y.Z`

### Commit Messages

Follow Conventional Commits specification:

- `feat: add new feature`
- `fix: resolve issue`
- `docs: update documentation`
- `style: formatting changes`
- `refactor: code restructuring`
- `test: add/modify tests`
- `chore: maintenance tasks`

### Pull Request Process

1. Create feature branch from `develop`
2. Make changes and commit frequently
3. Push branch and open Pull Request
4. Ensure CI passes
5. Request review from maintainers
6. Address feedback
7. Merge after approval

## Making Changes

### Adding New Features

1. Create issue for the feature
2. Create feature branch: `git checkout -b feature/feature-name`
3. Implement changes following architecture guidelines
4. Add/update tests
5. Update documentation if needed
6. Run full test suite: `pnpm test`
7. Lint and format: `pnpm lint && pnpm format`
8. Commit changes with descriptive message
9. Push and open PR

### Bug Fixes

1. Create issue describing the bug
2. Create fix branch: `git checkout -b fix/bug-description`
3. Write failing test that reproduces the bug
4. Fix the bug
5. Verify test passes
6. Run full test suite
7. Follow same process as features for PR

## Debugging

### Node.js Inspector

- Start with `--inspect` flag: `node --inspect dist/cli/index.js`
- Connect with Chrome DevTools at `chrome://inspect`

### VS Code Debugging

- Use built-in debugger with configurations in `.vscode/launch.json`
- Press F5 to start debugging

### Logging

- Use console.log for development only
- For production, use proper logging library (to be implemented)
- Remove debug statements before committing

## Performance Considerations

### Bundle Size

- Monitor dependencies with `pnpm ls`
- Avoid heavy dependencies when lighter alternatives exist
- Use dynamic imports for code splitting when applicable

### Memory Usage

- Watch for memory leaks in long-running processes
- Dispose of resources properly (event handlers, file handles, etc.)
- Use weak references when appropriate

## Security

### Dependency Security

- Run `pnpm audit` regularly
- Enable Dependabot for automatic security updates
- Review new dependencies before adding

### Code Security

- Validate and sanitize user inputs
- Use parameterized queries for databases (when implemented)
- Avoid eval() and similar dangerous functions
- Implement proper error handling to avoid information leakage

## Continuous Integration

### GitHub Actions Workflows

- CI runs on every push and pull request
- Checks include:
  - Installation and build
  - Linting
  - Testing
  - Type checking
- Failed checks prevent merging

### Environment Variables

- Never commit secrets to repository
- Use GitHub Secrets for CI/CD
- Use `.env.example` for documenting required variables
- Load environment variables safely in code

## Release Process

### Versioning

- Follow Semantic Versioning (MAJOR.MINOR.PATCH)
- Major: Breaking changes
- Minor: New features, backward compatible
- Patch: Bug fixes, backward compatible

### Preparing Release

1. Ensure all changes are merged to `develop`
2. Update changelog
3. Create release branch: `git checkout -b release/vX.Y.Z`
4. Bump version in package.json
5. Run final tests
6. Merge to main and develop
7. Tag release: `git tag vX.Y.Z`
8. Push tags: `git push --tags`

### Automated Releases

- GitHub Actions will handle:
  - Building artifacts
  - Creating GitHub Release
  - Publishing to npm (when ready)

## Troubleshooting

### Common Issues

**"Cannot find module" errors**

- Run `pnpm install` to reinstall dependencies
- Check TypeScript paths in tsconfig.json
- Ensure dist folder is cleaned: `rm -rf dist`

**Test failures**

- Run specific test: `pnpm test -- test/file.test.ts`
- Check if test isolation is broken
- Verify mocks are properly reset

**Linting errors**

- Run `pnpm lint --fix` to auto-fix fixable issues
- Check eslint config for rule explanations
- Temporarily disable rule with comment if absolutely necessary (add JSDoc explanation)

**TypeScript errors**

- Read error message carefully
- Use type assertions only when absolutely necessary
- Consider if the error reveals a design issue

### Getting Help

- Check existing issues before creating new ones
- Consult documentation in `/docs`
- Reach out to maintainers for complex issues
- Rubber duck debugging works wonders
