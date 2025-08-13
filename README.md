# CMS Playwright Tests
This is an Playwright framework and suite of automated tests for Simpleview CMS. Credit goes to Chris Garcia for creating most of the original tests in Katalon which have been reused in this test suite.

## Prerequisites
1. Install Node.js and npm: You need Node.js installed on your machine, which includes npm. You can download it from [nodejs.org](https://nodejs.org/).
2. Install Git: You'll need Git to clone the repository
3. Install VS Code

## Setup
Follow the steps below once you've completed the prerequsites

### 1. Clone the Repository
```bash
git clone https://github.com/simpleviewinc/cms-playwright-tests.git
cd C:\Users\YOUR_NAME\cms-playwright-tests
```

### 2. Install Project Dependencies
This command reads your package.json file and downloads all the necessary packages (including Playwright itself) into a new node_modules directory in their local project. From a Terminal window, navigate to your cms-playwright-tests directory, and run:  
```
npm install
```

### 3. Install Playwright Browsers
Playwright needs browser binaries (Chromium, Firefox, WebKit) to run tests. From a Terminal window, navigate to your cms-playwright-tests directory, and run the following command downloads them:
```
npx playwright install
```

### 4. Install the `dotenv` Package
This is necessary for creating required environment variables. From a Terminal window, navigate to your cms-playwright-tests directory, and run:  
```
npm install dotenv
```

### 5. Create an `.env` File
Create a file called .env (just the extension - no name) in the root of your project with the content below. Replace "your-cms-username", "your-cms-password", "your-dam-username", etc. with actual credentials.
```
CMS_USERNAME=your-sv-cms-username
CMS_PASSWORD=your-sv-cms-password

DAM_USERNAME=your-dam-username
DAM_PASSWORD=your-dam-password

NON_SV_USERNAME=your-non-sv-cms-username
NON_SV_PASSWORD=your-non-sv-cms-password
```

### 6. VERY IMPORTANT: Add your .env file to your .gitignore file
This ensures that sensitive credentials like usernames and passwords are not committed to your repository. This is a critical step to protect your credentials from being exposed publicly or to unauthorized users. 
6.1 Open or create a .gitignore file in the root of your project.
6.2 Add the following line to the file:
```
.env
```
##### Example .gitignore File:
If your .gitignore file already exists, it should look something like this after adding .env:
```
# Playwright
node_modules/
.env
/screenshots/
/videos/
/test-results/
/playwright-report/
/blob-report/
/playwright/.cache/
# Authentication state files
auth-*.json
```
6.3 Save the .gitignore file. By doing this, your .env file will not be tracked by Git, and its contents will remain private.

### 7. Install the "Playwright Test for VSCode" extension

Launch VS Code and install "Playwright Test for VSCode" extension from VS Code Marketplace. 
7.1 Open the cloned project folder (your cms-playwright-tests folder) in VS Code
7.2 Run Tests: The extension should automatically detect your Playwright   configuration (playwright.config.ts). You should then be able to:
• See tests listed in the Test Explorer view in VS Code.
• Run tests by clicking the play icon next to test blocks in your .spec.ts   files or from the Test Explorer.
• Debug tests

### 8. For LOCAL runs only
  The local branch has login paths for both RC and RC-Auto platforms. When you start running ANY test, the first step is to collect all the authentication pieces for each browser for each platform.
  This means that it will try to log in on both RC and RC-Auto. You will need to spin up both RC and RC-Auto platforms prior to logging in or the login step will fail and you will be unable to run any tests. 
  Please ensure that you:
  1. Open 2 separate CMD windows
  2. Start your normal wsl instance in each.
  3. Enter the cms-kube via: sv enterPod cms-kube
  4. Run one of the following in each CMD window
       a. sv startClient rc local
       b. sv startClient rc-auto local

  5. Run VS Code tests
