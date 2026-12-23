# Portfolio Maker

A web app for writing resumes, cover letters and networking emails, looking up jobs and keeping track of applications. It was my graduation project at The British University in Egypt.

An earlier version runs at [portfolioproai.vercel.app](https://portfolioproai.vercel.app/), and there is a [video of it](https://www.youtube.com/watch?v=sZ38tl7_HfE).

## What it does

- **Resumes:** seven steps with a live preview, then download as a PDF or print.
- **Cover letters and emails:** drafts from a job description or your notes, which you can edit.
- **Job research:** search a job collection by title, country, experience and role.
- **Application tracker:** status, interviews and follow-ups for every application.
- **Calendar and to-do lists:** interviews, deadlines and milestones.
- **Assistant:** a chat for career questions and practice interviews.

The AI rewrites the user's own notes. It is told not to invent employers, dates or results, but every draft still needs a check.

## Run it

You need Node.js 18 or newer, a MongoDB database, and free keys from [Clerk](https://clerk.com) and [Google AI Studio](https://aistudio.google.com).

```
npm install
```

Copy `.env.example` to `.env.local`, fill it in, then:

```
npm run dev
```

Open http://localhost:3000. `npm test` checks the code that reads the AI's answers.

The job search reads the `jobs` collection, which is not included. Each document needs `job_title`, `role`, `experience`, `qualifications`, `salary_range`, `country` and `skills`.

## How it is built

Next.js 14 with server actions, MongoDB through Mongoose, Clerk for sign-in, Google Gemini, Tailwind CSS and Radix UI.

| Folder | Content |
| --- | --- |
| `app` | Pages |
| `actions` | Server code. Every action that touches saved data checks who is signed in |
| `components` | Forms, cards, navigation and previews |
| `context` | State shared between pages, and the AI prompts |
| `models` | Database schemas |

## Known limits

- There is no limit on how many AI requests a user can make.
- Saved documents belong to an email address. If you change your primary email, the old documents no longer show.
- Saved resumes are private to their owner, so there are no public links.
