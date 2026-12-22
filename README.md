# NightGuard SonarQube demo

This independent baseline intentionally contains one unused local constant in `src/total.js` on line 2. The expected finding is `javascript:S1481`. The function should still return price plus tax; the tests assert behavior rather than the presence of the defect.

Use Node.js 24. No dependencies or credentials are needed for local tests:

```sh
npm test
npm run coverage
```

CI runs the behavioral tests with coverage on main pushes and pull requests targeting main. It submits `lcov.info` to the dedicated SonarQube Cloud project and waits for the quality gate. The repository variables are `SONAR_ORGANIZATION` and `SONAR_PROJECT_KEY`; the scanner credential is the Actions secret `SONAR_TOKEN`. Untrusted fork runs fail before checkout. A failing baseline gate must not be bypassed. Confirm the actual finding against the analyzed Git revision before attempting any repair.
