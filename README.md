# Assignment 2 · User registration

The React form sends a name, email and password to an Express API. PostgreSQL stores the user with a hashed password. A successful POST /users returns HTTP 201 with the new ID, name and email.

## Run locally (Windows)
1. Install Node.js 22 and PostgreSQL. In pgAdmin, open Query Tool on the postgres database and run `CREATE DATABASE ecommerce_test;` once.
2. Open a terminal in the extracted folder containing package.json. Run `copy .env.example .env` in PowerShell or Command Prompt. On macOS/Linux use `cp .env.example .env`.
3. Edit .env and replace YOUR_PASSWORD with your local PostgreSQL password. Use a dedicated assignment database. The app and test create the users table automatically.
4. Run the following commands in the same terminal.

```sh
npm install
npm test
npm start
```

Open http://localhost:3000 to register a user. npm start builds the React form before starting Express.

## How the test works
tests/users.test.js sends an HTTP request to the Express app using Supertest. Jest checks for status 201, queries PostgreSQL for the unique test email, compares the stored ID and name, and checks the password hash. The afterAll hook deletes the test email and closes the connection even if an assertion fails.

## Submit
From the folder containing package.json, create a GitHub repository and push the project. Include .github/workflows/test.yml. Keep .env and node_modules out of Git.
Open the repository's Actions tab, select Integration Tests, and check the run for your pushed commit. GitHub starts PostgreSQL, runs npm install, npm test and npm run build. Submit the repository URL after the run turns green.
