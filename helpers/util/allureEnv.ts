import fs from 'fs';
import path from 'path';

export function writeAllureEnvironment() {
  const resultsDir = path.resolve('allure-results');

  // ✅ Ensure directory exists
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const content = `
Framework=Playwright + Cucumber
Language=TypeScript
DB=SAP HANA
Environment=${process.env.NODE_ENV || 'local'}
  `.trim();

  fs.writeFileSync(
    path.join(resultsDir, 'environment.properties'),
    content
  );
}
