# Testing Documentation

## Overview

This Spotify clone project implements comprehensive testing following 2025 best practices, including unit tests, integration tests, and end-to-end tests with a focus on accessibility and user experience.

## Testing Stack

### Unit & Integration Tests
- **Jest**: Test runner and assertion library
- **React Testing Library**: Component testing with user-centric approach
- **@testing-library/jest-dom**: Custom matchers for DOM assertions

### End-to-End Tests
- **Playwright**: Cross-browser E2E testing
- **Multi-browser support**: Chromium, Firefox, WebKit
- **Mobile testing**: Pixel 5, iPhone 12 viewports

## Running Tests

### Unit Tests
```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage report
npm run test:coverage
```

### E2E Tests
```bash
# Run all E2E tests
npm run test:e2e

# Run with UI mode
npm run test:e2e:ui
```

## Test Structure

### Unit Tests
Located in `__tests__` folders next to the components they test:
- `components/__tests__/` - Component unit tests
- `app/__tests__/` - Page component tests
- `app/[route]/__tests__/` - Route-specific tests

### E2E Tests
Located in `e2e/` folder:
- `home.spec.ts` - Homepage user flows
- `navigation.spec.ts` - Navigation between pages
- `search.spec.ts` - Search functionality
- `accessibility.spec.ts` - Accessibility compliance

## Testing Best Practices (2025)

### 1. User-Centric Testing
Tests focus on user behavior rather than implementation details:
```typescript
// Good - Testing user interaction
const button = screen.getByRole('button', { name: /play/i })
expect(button).toBeVisible()

// Avoid - Testing implementation
expect(wrapper.find('.play-button')).toHaveLength(1)
```

### 2. Accessibility First
Every test ensures proper accessibility:
- Semantic HTML validation
- ARIA labels and roles
- Keyboard navigation
- Screen reader compatibility

### 3. Test Coverage Goals
- Minimum 70% coverage for branches, functions, lines, statements
- Critical user paths have 100% coverage
- Accessibility tests for all interactive components

### 4. Performance Testing
E2E tests verify Core Web Vitals:
- Page load times
- Interactive responsiveness
- Visual stability

### 5. Mobile-First Testing
All features tested on mobile viewports:
- Responsive layouts
- Touch interactions
- Mobile-specific behaviors

## Test Organization

### Component Tests
Test individual component behavior:
- Props rendering
- User interactions
- State changes
- Accessibility

### Page Tests
Test page-level functionality:
- Data fetching
- Layout rendering
- Section visibility
- Integration between components

### E2E Tests
Test complete user flows:
- Navigation paths
- Search workflows
- Music player interactions
- Cross-page state

## Continuous Integration

Tests run automatically on:
- Pull requests
- Main branch commits
- Pre-deployment checks

### CI Configuration
```yaml
# Example GitHub Actions workflow
- name: Run Tests
  run: |
    npm run test:coverage
    npm run test:e2e
```

## Writing New Tests

### Component Test Template
```typescript
import { render, screen } from '@testing-library/react'
import { ComponentName } from './component-name'

describe('ComponentName', () => {
  it('should render correctly', () => {
    render(<ComponentName />)
    expect(screen.getByRole('heading')).toBeInTheDocument()
  })

  it('should handle user interaction', async () => {
    render(<ComponentName />)
    const button = screen.getByRole('button')
    await userEvent.click(button)
    // Assert expected behavior
  })

  it('should be accessible', () => {
    const { container } = render(<ComponentName />)
    // Accessibility assertions
  })
})
```

### E2E Test Template
```typescript
import { test, expect } from '@playwright/test'

test.describe('Feature Name', () => {
  test('should complete user flow', async ({ page }) => {
    await page.goto('/')
    // User interactions
    await expect(page.getByText('Expected Result')).toBeVisible()
  })
})
```

## Debugging Tests

### Unit Tests
```bash
# Run specific test file
npm test -- playlist-card.test.tsx

# Run with verbose output
npm test -- --verbose
```

### E2E Tests
```bash
# Run in headed mode
npm run test:e2e -- --headed

# Debug specific test
npm run test:e2e -- --debug home.spec.ts
```

## Coverage Reports

Coverage reports are generated in `coverage/` folder:
- `coverage/lcov-report/index.html` - Visual coverage report
- `coverage/coverage-summary.json` - JSON summary

## Resources

- [Testing Library Best Practices](https://testing-library.com/docs/queries/about)
- [Playwright Documentation](https://playwright.dev)
- [Jest Documentation](https://jestjs.io)
- [React Testing Guide](https://react.dev/learn/testing)
