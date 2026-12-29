# InterviewMate
AI mock interview website: HTML, CSS, JavaScript, Node.js, Express and the Claude API.

## Run on your computer
1. Install Node.js (LTS) from nodejs.org.
2. Create an API key at platform.claude.com and add credit (the API is paid).
3. In this folder: npm install
4. Set the key and start:
   Mac/Linux:  export ANTHROPIC_API_KEY="your-key"  then  npm start
   Windows PowerShell:  $env:ANTHROPIC_API_KEY="your-key"  then  npm start
5. Open http://localhost:3000

Never put the key in public/ or upload it to GitHub.
This demo has no login or rate limit, so do not share a public deployment:
anyone could use your credit.

## Features
- Demo profile with photo and resume PDF
- Dashboard with past interviews (saved in the browser)
- Technical, Behavioural and HR interviews with follow-up questions
- Spoken questions, typed or voice answers, skip and back options
- Score out of 100 with skill-wise feedback

## How it works
Browser -> Express server (server.js) -> Claude API -> browser
