# AI Organiser

Paste in messy notes and get a short summary plus action items, with owners and due dates where the notes give them. Tasks from all notes are kept in one place, and a Today view shows up to five that are high priority, due today or overdue.

Each task shows the line it came from, and the app checks that the quote really appears in your note.

## How to run it

You need Node.js 22.12 or newer and a free [Groq](https://console.groq.com) API key.

```bash
git clone https://github.com/YOUR_USERNAME/ai-organiser.git
cd ai-organiser
npm install
cp .env.example .env    # then add your GROQ_API_KEY
npm run dev
```

Open http://localhost:5173. Sample notes are in `samples/`.

## Decisions and why

- **React, TypeScript and Express:** one language across the app, and one I already know.
- **MVC structure:** routes, controllers, models and services each have one job.
- **Groq with `openai/gpt-oss-120b`:** a free tier that needs no billing setup.
- **Zod:** the same schema tells the AI what to return and checks the reply.
- **Quote checking:** AI output can be wrong, so each task can be traced to the note.
- **JSON file storage:** enough for one user, with no database to set up. It doesn't persist on serverless hosting, so the app runs locally.
- **Server-side API key:** the key never reaches the browser.

## How I used AI

I used Claude to plan the steps, write much of the code, restructure it into MVC and debug errors. I ran each step myself and tested it with sample notes.

## One place the AI got it wrong

Claude told me that keeping my API key in `.env.local` would work with `vercel dev`. The function could not read it and failed with "GROQ_API_KEY environment variable is missing". I read the terminal error and applied a fix: **[say which fix worked]**. The app now loads `.env` directly when the server starts.

## What I would improve with more time

- Catch duplicate tasks that are worded differently.
- Edit a task's owner, date or priority.
- Add automated tests for priority ranking and quote checking.
- Use a real database that handles simultaneous writes, then deploy it.
- Ask questions about past notes.