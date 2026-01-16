# Capslock Landing Page - Playwright Test Automation

This project contains automated end-to-end tests for the Capslock landing page using Playwright with TypeScript.

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Project Structure

```
capslock/
├── .github/
│   └── workflows/
│       └── playwright.yml  # GitHub Actions CI/CD workflow
├── tests/              # Test files (5 test scenarios)
├── helpers/            # Reusable helper functions for form interactions, network monitoring, page interactions, and video controls
├── test-data/          # Test data constants and XPath selectors
├── package.json        # Project dependencies and scripts
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── Dockerfile          # Docker configuration for consistent test execution
├── docker-compose.yml  # Docker Compose configuration
├── README.md           # Project documentation
└── CASES.md            # Test cases documentation
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (see browser):
```bash
npm run test:headed
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Run a specific test file:
```bash
npx playwright test tests/responsive-view.spec.ts
```

### Run tests for a specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Running Tests with Docker

Docker ensures consistent test execution across different operating systems, eliminating visual differences in screenshots.

### Prerequisites
- Docker and Docker Compose installed on your system

### Run tests in Docker:
Use the npm scripts from `package.json`:
```bash
npm run test:docker
```

For a clean run (removes orphaned containers):
```bash
npm run test:docker:clean
```

Test results and reports are saved to your local `test-results/` and `playwright-report/` directories. View the HTML report:
```bash
npx playwright show-report
```

> **Note:** This is v2 of the repository. Some tests may fail when running in Docker (e.g., performance audit test with `playwright-lighthouse` ES Module compatibility, responsive view tests missing Linux snapshots, secure data test payload validation). These issues were not addressed due to time constraints but are documented for future improvements.

## GitHub Actions CI/CD

Tests run automatically on every push and pull request using GitHub Actions. The workflow runs tests in parallel across all three browsers (Chromium, Firefox, WebKit) and uploads test reports as artifacts.

**Workflow:** [View GitHub Actions workflow](https://github.com/andreiancas22/capslock-playwright-repo/actions/workflows/playwright.yml)

### View test results:
- Go to the **Actions** tab in your GitHub repository
- Click on the workflow run to see test results
- Download artifacts to view detailed HTML reports and screenshots

The workflow file is located at `.github/workflows/playwright.yml`.

> **Note:** GitHub Actions tests may fail due to OS configuration differences (Linux vs macOS). Refining the workflow configuration for consistent cross-OS execution is planned for v2, but was not implemented in this version to avoid overcomplicating the setup.

## Cross-Browser Testing

Tests are configured to run on three browsers:
- **Chromium**
- **Firefox**
- **WebKit** (Safari)

By default, all browsers run in parallel. Each browser project runs with parallel workers for faster execution.

## Parallelization

The test suite is configured for parallel execution:
- **Workers**: 4 workers locally, 2 workers in CI environments
- **Projects**: Each browser (Chromium, Firefox, WebKit) runs as a separate project in parallel
- This enables both parallel execution across browsers AND parallel workers within each browser

## Test Report

After running tests, view the HTML report:
```bash
npx playwright show-report
```

The report is also automatically generated in the `playwright-report/` directory.

## Test Data

Test data constants are stored in `test-data/constants.ts`:
- Test URL: `https://test-qa.capslock.global/`
- Test name: Ancas Andrei
- Test email: ancas.andrei22@gmail.com
- Zip codes: 11111 (N/A), 68901 (VALID)
- Phone number: (786) 753-6425

## Known Defects

## The following defects have been discovered during test implementation:

### 1. Performance Metrics Below Thresholds

**Short description:**
Lighthouse performance audit do not meet the desired thresholds. Performance: 60/80, Accessibility 83/90, SEO 50/90

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Run Lighthouse audit using Playwright
3. Check performance, accessibility, and SEO scores

**Expected behaviour:**
- Performance score should be > 80
- Accessibility score should be > 90
- SEO score should be > 90

**Test File**: `tests/performance-audit.spec.ts`

---

### 2. Form Data Not Captured in Request Payload

**Short description:**
When submitting the form with all required fields (zip code, name, email, phone number), the request payload does not contain all the submitted form data. 

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Submit the valid form
3. Inspect the API request payload to `/test-task/handle-form`

**Expected behaviour:**
- The API request payload should contain all submitted form data fields: `zipCode`, `email`, `name`, `phone`, `interests`, and `rentalProperty`
- All form data values should match the test data

**Test File**: `tests/secure-data.spec.ts`

---

## Defects Found During Exploratory Testing / Test Scenario Definition

The following defects were discovered during exploratory testing and test scenario definition (referenced in `CASES.md`):

### 1. API Request Triggered Before Form Completion

**Short description:**
The API request to `/test-task/handle-form` is being triggered at the beginning of the form submission process (after zip code entry) instead of at the end after all form data has been collected and submitted.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Submit valid zip code (68901) in the primary form
3. Observe network requests - API call to `/test-task/handle-form` is made immediately
4. Continue through form steps (interests, rental property, name, email, phone)
5. Notice that the API request was already made before completing all steps

**Expected behaviour:**
- The API request should be made only after the user completes all form steps (zip code, interests, rental property selection, contact information, and phone number)
- The API request should contain all submitted form data: `email`, `name`, `phone`, `zipCode`, `interests`, and `rentalProperty`
- The request should be sent as a single API call at the final submission step

**Reference**: Test Cases 1 & 2 from `CASES.md`

---

### 2. Favicon 404 Error

**Short description:**
The landing page attempts to load a favicon that does not exist, resulting in a 404 error in the browser console and network requests.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Open browser developer tools (Network tab)
3. Observe the page load
4. Check for favicon.ico request - returns 404 status

`Side note: This should be reproducible with this test: tests/requests-validation.spec.ts - was expecting to catch it here but did not have time to investigate why playwright does not intercept the favicon request.`

**Expected behaviour:**
- Favicon should be available and return status 200

**Reference**: Test Case 3 from `CASES.md` (All assets loaded correctly)

---

### 3. Form Data Not Persisting During Browser Navigation

**Short description:**
When using browser back/forward navigation during form completion, the form state is not preserved. Selected interests and entered data are lost when navigating between form steps.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Enter valid zip code (68901) and proceed
3. Select 2 interest options (e.g., "Safety" and "Therapy")
4. Click browser Back button and then Forward

**Expected behaviour:**
- The "Interests" step should still be visible after forward navigation
- Form state should persist during browser navigation

**Reference**: Test Case 15 from `CASES.md`

---

### 4. Form Redirects Between Top and Bottom Forms

**Short description:**
When entering a zip code in the bottom form, the page automatically redirects to the top form. If the user returns to step 2 in the bottom form, it remains on that form, causing inconsistent form behavior.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Scroll to the bottom form
3. Enter a zip code in the bottom form
4. Observe automatic redirect to the top form at step 1
5. Navigate to step 2 in the bottom form
6. Notice it stays on the bottom form

**Expected behaviour:**
- Forms should be independent - completing one form should not affect the other
- No automatic redirects between forms should occur
- Each form should maintain its own state independently

---

### 5. Review Image at Position 5 Does Not Open Slideshow

**Short description:**
After clicking "Show more" in the reviews section, the image at position 4 (4th review) does not open the slideshow modal when clicked.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Scroll to the reviews section
3. Click "Show more" button
4. Click on the 4th review image
5. Observe that slideshow modal does not open

**Expected behaviour:**
- The slideshow functionality should work consistently for all review images

**Reference**: Test Case 8 from `CASES.md`

---

### 6. Form Data Shared Between Top and Bottom Forms

**Short description:**
When completing the top form, the data automatically populates the bottom form, and vice versa. Forms should remain independent with separate data entry.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Complete the top form with test data (zip code, name, email, etc.)
3. Scroll down to the bottom form
4. Observe that the bottom form is pre-filled with data from the top form
5. Complete the bottom form with different data
6. Scroll back to top form - observe it's filled with bottom form data

**Expected behaviour:**
- Top and bottom forms should be completely independent
- Each form should start empty and maintain its own separate state

---

### 7. Unwanted Focus Jump on Form Actions

**Short description:**
When performing actions in either the top or bottom form (clicking "Next" or navigating to the next step), the page automatically scrolls and forces focus on the form, creating a glitchy user experience. (i am not reffering here to the issue when it jumps to another form)

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Start filling either the top or bottom form
3. Click "Next" button to proceed to the next step
4. Observe automatic scroll and focus jump to the form

**Expected behaviour:**
- Forms should not force focus or scroll when navigating between steps
- User should remain at their current scroll position

---

### 8. Typo in Text Content - Extra Asterisks

**Short description:**
There is a typo in the text content where two asterisks (`**`) appear at the end of a sentence: "1.6 million older adults seek emergency care..."

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Locate the text section containing "1.6 million older adults seek emergency care..."
3. Read to the end of the paragraph
4. Observe the two asterisks (`**`) at the end

**Expected behaviour:**
- Text should not contain formatting artifacts like extra asterisks
- No markdown or formatting syntax should be visible to users

---

### 9. Image Carousel Drag Behavior Issue

**Short description:**
When dragging images in the carousel at the bottom (small thumbnail images), the selection does not always return correctly after drag release. The carousel should allow dragging without automatically returning and selecting the image.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Locate the image carousel with small thumbnail images at the bottom
3. Start dragging a thumbnail image
4. Release the drag
5. Observe that the selection does not always return to the correct position
6. Notice that the image gets selected automatically on drag release

**Expected behaviour:**
- Dragging should be smooth and allow free movement
- Selection should not automatically change on drag release
- The carousel should not force selection of the image being dragged
- Drag behavior should be consistent and predictable

**Reference**: Test Case 5 from `CASES.md`

---

### 10. Estimate Your Cost Button Not Working on Mobile View

**Short description:**
On mobile viewport (375x667 - iPhone SE), clicking the "Estimate Your Cost" button does not function properly. It should navigate to or show the form, but the action does not work.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Change viewport to mobile (375x667 - iPhone SE) or use mobile device
3. Scroll to locate the "Estimate Your Cost" button
4. Click the "Estimate Your Cost" button
5. Observe that nothing happens or the form does not appear

**Expected behaviour:**
- Clicking the button should navigate to or display the form
- Mobile users should be able to access the form via this button

**Reference**: Test Case 4 from `CASES.md`

---

### 11. Estimate Your Cost Button Overlap on Mobile View

**Short description:**
On mobile viewport, the "Estimate Your Cost" button has visual overlap with the text module containing "1.6 million older adults seek emergency care...". This creates a layout issue where content overlaps.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Change viewport to mobile (375x667 - iPhone SE) or use mobile device
3. Scroll to locate the "Estimate Your Cost" button
4. Observe the text module with "1.6 million older adults seek..."
5. Notice visual overlap between the button and the text module

**Expected behaviour:**
- No content should overlap on mobile view
- The "Estimate Your Cost" button should have proper spacing
- Text modules and buttons should have adequate margins
- Layout should be clean and properly spaced on all viewports

**Reference**: Test Case 4 from `CASES.md`

---

### 12. Location Display Hardcoded and Always Shows Available

**Short description:**
The location display "Available in Bihor County" is hardcoded in the HTML and always shows "available" status regardless of the actual geographic location. The location does not update dynamically based on geolocation or user's actual location.

**Steps to repro:**
1. Navigate to `https://test-qa.capslock.global/`
2. Observe the location display in the header showing "Available in Bihor County"
3. Change browser geolocation to a different location (e.g., Los Angeles, Oradea)
4. Reload the page
5. Notice that the location still shows "Bihor County" and "available" status
6. Test with different locations - all show the same hardcoded value

**Expected behaviour:**
- Location should be determined dynamically based on user's geolocation or IP address
- Service availability status should reflect whether service is actually available in that location
- Different locations should display different city names and availability status

**Reference**: Test Case 10 from `CASES.md` (Localization functionality)

---


## Future Improvements

The following improvements are planned for this project:

### Docker Environment

Add Docker environment configuration to ensure consistent test execution across different operating systems and eliminate visual differences in screenshots.

**Benefits:** Consistent test results across Windows, macOS, and Linux with reproducible test environment for CI/CD pipelines.

**Implementation:** Create `Dockerfile` with Playwright and all dependencies, add `docker-compose.yml` for easy setup, and configure Docker to run tests in headless mode with consistent viewport settings.

> **Note:** Currently, visual regression tests (screenshots) are generated on macOS. Users running visual tests on different operating systems (Windows, Linux) may encounter visual differences in screenshots due to OS-specific font rendering, browser behavior, and display settings. This is why Docker environment is recommended for consistent results across all platforms.

### GitHub Actions CI/CD ✅

Automated test execution using GitHub Actions runs tests on every push and pull request for early bug detection.

**Status:** Implemented - See `.github/workflows/playwright.yml` for the workflow configuration. Tests run in parallel across Chromium, Firefox, and WebKit with test reports uploaded as artifacts.

### Flaky Test Detection & Reporting

Implement automated test result parsing to identify flaky tests and generate reports for faster intervention by automation engineers.

**Benefits:** Automatic detection of flaky tests with failure patterns, browser-specific issues, and suggested fixes to reduce manual investigation time.

**Implementation:** Create test result parser script to analyze Playwright reports, identify tests that pass on retry, track failure patterns across browsers, and generate flaky test reports with actionable insights.

### Playwright MCP Agents Integration

Integrate Playwright Test Agents (planner, generator, healer) for automated test generation and maintenance using AI-powered tools.

**Benefits:** Automated test planning from requirements, test code generation from plans, and automatic test repair for faster test development and maintenance.

**Implementation:** Initialize Playwright agents using `npx playwright init-agents --loop=vscode`, reference agents in `.cursorrules`, and use `CASES.md` as context for test generation. Reference: https://playwright.dev/docs/test-agents

### Cursor Rules & AI Context Optimization

Add comprehensive `.cursorrules` file and context documentation to improve AI-generated code quality and project understanding.

**Benefits:** Better AI code generation with project context, consistent code patterns, and faster onboarding for new team members through clear guidelines.

**Implementation:** Create `.cursorrules` with project structure, coding patterns, and Playwright agent references, plus `CONTEXT.md` with quick reference guide for AI tools.

### Best Practices & Test Cases Documentation

Document best practices and consolidate all test cases in structured format for better AI context and team reference.

**Benefits:** Clear guidelines for test writing, consistent code quality, improved AI understanding of project patterns, and faster onboarding for new developers.

**Implementation:** Create `BEST_PRACTICES.md` with test writing guidelines, selector strategies, and network testing patterns, and ensure `CASES.md` contains all test scenarios for AI context.
