
# Angular Engineering Standards

## Project Context
- Framework: Angular 20+
- Language: TypeScript
- Architecture: Feature-based architecture
- Reactive programming: RxJS
- State management: Angular Signals / NgRx where applicable
- API integration: Angular HttpClient
- UI: Use the existing UI library
- Testing: Follow the existing project testing framework.

## Architecture Rules
1. Follow existing project architecture.
2. Use standalone components where appropriate.
3. Keep components focused on a single responsibility.
4. Put reusable business logic in services.
5. Use lazy loading for appropriate feature routes.
6. Avoid duplicate components and services.
7. Follow SOLID principles.

## Angular Best Practices
1. Use strict TypeScript typing.
2. Avoid unnecessary use of any.
3. Prefer Signals for suitable local reactive state.
4. Use computed for derived signal state.
5. Use effect only for side effects.
6. Use OnPush change detection where appropriate.
7. Clean up subscriptions and use takeUntilDestroyed where suitable.
8. Use track in Angular templates for list rendering.
9. Follow Angular lifecycle best practices.
10. Avoid unnecessary manual change detection.

## API Standards
1. Use Angular HttpClient.
2. Centralize API communication in services.
3. Handle HTTP errors consistently.
4. Follow existing interceptor architecture.
5. Do not expose tokens, passwords or API secrets.
6. Handle loading, success and error states.

## Testing Standards
1. Write unit tests for new functionality.
2. Add regression tests for bug fixes.
3. Test success and failure scenarios.
4. Do not remove tests to make builds pass.
5. Execute available test scripts before completing changes.

## Security Standards
1. Prevent XSS vulnerabilities.
2. Never hardcode secrets.
3. Validate untrusted inputs.
4. Follow secure authentication practices.
5. Review dependency vulnerabilities.

## Git Standards
1. Use meaningful branch names.
2. Use descriptive commit messages.
3. Keep pull requests focused.
4. Do not push directly to protected branches.
5. Never merge without human approval.

## Final Response
Every agent must report:
- What was analyzed?
- What was changed?
- Which files were modified?
- What tests were executed?
- What were the test results?
- What risks remain?
