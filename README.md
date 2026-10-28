# Playwright Javascript with Cucumber framework

This repository contains **UI and API test automation** using **Playwright - Javascript with Cucumber framework**.  
Tests are executed in parallel across multiple browsers, and HTML reports are generated automatically.

---

## **Project Structure**
- `allure-results/` - Folder for JSON, CSV, videos and screenshot sused to generate the Allure report.
- `tests/features/` – Feature files for Cucumber BDD scenarios.
- `tests/steps/` – Step definitions for UI and API scenarios.
- `tests/pages/` – Page Object Model (POM) classes for UI automation.
- `tests/data/` – Central object repository for UI elements.
- `tests/hooks/` – Cucumber hooks for setup, teardown, screenshots, and videos.
- `tests/models/` – Data models used in test automation.
- `tests/utils/` – Utility scripts (e.g., `cleanReports.js`).
- `reports/` – Folder for JSON, screenshots, videos, and HTML reports used to generate the HTML report.

---

## **Setup**

1. Install dependencies:

```bash
npm install
```

2. Make sure Playwright browsers are installed:

```bash
npx playwright install
```

3. Make sure Allure is installed:

```bash
npm install --save-dev allure-cucumberjs 
```
---

## **Available npm Scripts**

| Script | Description |
|--------|-------------|
| `npm run ui:all-show-report` | Run UI tests on **all browsers in parallel**, then generate Allure report. |
| `npm run ui:chromium` | Run UI tests tagged `@ui` on **Chromium** in parallel (3 threads), output JSON to `reports/json/chromium.json`. |
| `npm run ui:firefox` | Run UI tests tagged `@ui` on **Firefox** in parallel (3 threads), output JSON to `reports/json/firefox.json`. |
| `npm run ui:webkit` | Run UI tests tagged `@ui` on **WebKit** in parallel (3 threads), output JSON to `reports/json/webkit.json`. |
| `npm run api` | Run API tests tagged `@api` in parallel (3 threads), output JSON to `reports/json/api.json`, then generate report. |
| `npm run test:all` | Run **all UI and API tests in parallel** and generate a consolidated HTML report. |
| `npm run report` | Generate HTML report from JSON files using `generateReport.mjs`. |
| `npm run allure-report` | Generate Allure report. |
| `npm run clean:reports` | Cleans the `reports` folder (JSON, screenshots, videos) before running tests. |
---

## **Test Execution Examples**

- **Run Chromium UI tests only:**

```bash
npm run ui:chromium
```

- **Run all UI tests on all browsers and generate report:**

```bash
npm run ui:all
```

- **Run API tests only:**

```bash
npm run api
```

- **Run all UI + API tests and generate report:**

```bash
npm run test:all
```

- **Generate HTML report manually from existing JSONs:**

```bash
npm run report
```

- **Generate Allure report:**

```bash
npm run allure-report
```

---

## **Reports**

- JSON files are saved under `reports/json/`.  
- Screenshots and videos (for UI tests) are saved under `reports/screenshots/` and `reports/videos/`.  
- HTML report is generated in `reports/html/index.html` and will automatically open after generation.
- Allure report is generated in `reports/allure-report` and will automatically open after generation include the screenshots each steps and videos in the teardown.

---

## 👋 A Note to Reviewers

Hi there! 👋

Thank you for taking the time to check out my test project. This repository showcases my **Playwright Javascript with Cucumber framework**, along with my approach to **clean code, parallel execution, and well-structured reports**.

I hope this gives you a clear idea of how I work and how I approach automation challenges.

If my work aligns with what you’re looking for, I’d be genuinely excited for the opportunity to contribute to your team and future projects. 😊

Looking forward to connecting,  
**Restiyanti**

---
