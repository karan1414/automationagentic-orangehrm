# OrangeHRM smoke suite

Run `npm ci`, then `npx playwright install chromium`. Set `BASE_URL` to the
authorized OrangeHRM HTTPS origin. Supply `TEST_USERNAME` and `TEST_PASSWORD`
through the environment for authenticated tests. Never commit account values.

Run `npm run build` to type-check and `npm test` to run the specs.
The existing smoke test only checks the signed-out page. Use the
[login scenario](features/login.feature) as input to AutomationAgentic.
Reuse [LoginPage](pages/login-page.ts) for navigation and sign-in in new specs.
