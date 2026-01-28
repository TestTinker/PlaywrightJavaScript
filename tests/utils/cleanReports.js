import fs from 'fs';
import path from 'path';

const REPORTS_FOLDER = path.join(process.cwd(), 'reports');
const ALLURE_RESULTS_FOLDER = path.join(process.cwd(), 'allure-results');

if (fs.existsSync(REPORTS_FOLDER)) {
  fs.rmSync(REPORTS_FOLDER, { recursive: true, force: true });
  console.log('🧹 Reports folder cleaned');
}
fs.mkdirSync(REPORTS_FOLDER, { recursive: true });


if (fs.existsSync(ALLURE_RESULTS_FOLDER)) {
  fs.rmSync(ALLURE_RESULTS_FOLDER, { recursive: true, force: true });
  console.log('🧹 allure-results folder cleaned');
}
fs.mkdirSync(ALLURE_RESULTS_FOLDER, { recursive: true });
