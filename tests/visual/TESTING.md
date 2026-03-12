---
# Web Application Testing with Playwright

Use this toolkit to interact with and test local web applications using Playwright, a browser automation library for web testing.

## Key Features

* Cross-browser testing on Chrome, Firefox, Safari, Safari
* Visual regression testing with screenshot comparison
* Built-in Waits for element
* Network request logging and
* CI/CD integration with GitHub Actions
* Live reload support for test server
* Mobile menu toggle testing
* Dark mode testing
* Theme toggle functionality
* Footer verification

* Accessible navigation testing
* Performance testing

## Setup

1. Create `tests/visual/` directory in the theme
2. Add BackstopJS configuration
3. Add test scenarios to BackstopJS config

## Test Scenarios

### Visual Tests
1. **Homepage - Light Mode**
   - URL: `file://tests/visual/stories/home.html`
   - Viewports: mobile, desktop
   - Selectors: [".site-header", ".site-footer", "main"]

2. **Homepage - Dark Mode**
   - URL: `file://tests/visual/stories/home.html`
   - Viewports: mobile, desktop
   - Selectors: [".site-header", ".site-footer"]
   - OnBeforeScript: `setDarkMode.js`

3. **Documentation Page**
   - URL: `file://tests/visual/stories/docs.html`
   - Viewports: mobile, desktop
   - Selectors: [".docs-sidebar", "main"]

## Running Tests

```bash
npm test
```

---

## Usage

### Run All tests

```bash
npm test
```

### Run visual regression tests

```bash
npm run test:visual
```

### Run tests during CI

```bash
npm run test:ci
```

## CI/CD

Build and deploy using GitHub Actions:
