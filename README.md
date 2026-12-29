# InterviewMate 🎤

**AI-Powered Mock Interview Simulator**

InterviewMate is an AI-powered mock interview platform built using HTML, CSS, JavaScript, Node.js, Express.js and Google Gemini API. It helps candidates prepare for technical, behavioural and HR interviews through interactive AI-driven interview sessions.

## Features

- Demo profile with photo and resume PDF.
- Dashboard with past interviews (saved in the browser).
- Technical, Behavioural and HR interviews.
- Dynamic AI-generated interview questions.
- Follow-up questions based on responses.
- Spoken questions and voice or typed answers.
- Skip and back options during interviews.
- Performance score out of 100.
- Skill-wise feedback and evaluation.

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- AI Integration: Google Gemini API
- Voice: Web Speech API

## Installation and Setup

1. Install Node.js (LTS) from https://nodejs.org/

2. Clone the repository:

```bash
git clone https://github.com/aakashiansh25-cmyk/InterviewMate.git
```

3. Navigate to the project folder:

```bash
cd InterviewMate
```

4. Install dependencies:

```bash
npm install
```

5. Create a `.env` file in the root directory and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

6. Start the application:

```bash
npm start
```

7. Open your browser:

```text
http://localhost:3000
```

## How It Works

Browser → Express Server (`server.js`) → Google Gemini API → Browser

## Security

- Store your Gemini API key in environment variables.
- Never upload `.env` to GitHub.
- Keep your API key private.
- A public deployment should have authentication, rate limiting and usage controls to prevent API abuse.

## Author

**Aakashi Ansh**

GitHub: https://github.com/aakashiansh25-cmyk
