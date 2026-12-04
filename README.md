# SamosirGo frontend navigation tests - My first automation testing 

This project uses Cucumber for Gherkin scenarios and Playwright for browser
automation. The page object uses CSS selectors because the two home-page links
do not have IDs; XPath is not needed for these elements

## Run

```sh
npm install
npx playwright install chromium
npm test
```

By default, the tests run against `https://samosirgo.web.id`. Set `BASE_URL` to
run them against another deployment.
