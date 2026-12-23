import { Button } from "@/components/ui/button";
import { Briefcase, Calendar, FileText, ListChecks, Mail, MessageSquare, Search } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Portfolio Maker",
  description: "Write resumes and cover letters, search jobs and keep track of your applications.",
};

const features = [
  { icon: FileText, title: "Resumes", text: "Fill in seven short steps and watch the preview. Download the result as a PDF or print it." },
  { icon: Mail, title: "Cover letters and emails", text: "Paste a job description or describe the contact, get a draft, then edit it." },
  { icon: Search, title: "Job research", text: "Look up the skills, qualifications and salary range of a job title." },
  { icon: Briefcase, title: "Application tracker", text: "Record each application with its status, interviews and follow-ups." },
  { icon: Calendar, title: "Calendar", text: "Keep interviews and deadlines in one place." },
  { icon: ListChecks, title: "To-do lists", text: "Break a goal into milestones and see how far you are." },
  { icon: MessageSquare, title: "Assistant", text: "Ask career questions or practise an interview in a chat." },
];

const questions = [
  { question: "What does the AI do?", answer: "It rewrites your own notes as resume text and drafts letters and emails. It is told not to invent facts, but check every draft before you send it." },
  { question: "Do I need an account?", answer: "You can fill in a resume without one. You need to sign in to use the AI and to save your work." },
  { question: "Where does my text go?", answer: "Saved documents are stored in the site's database under your email address. Text that you ask the AI to work on is sent to Google Gemini." },
];

export default function LandingPage() {
  return (
    <div className="container max-w-5xl px-4">
      <section className="py-16 md:py-24">
        <h1 className="max-w-2xl">Write your resume and keep track of your job search</h1>
        <p className="max-w-xl text-muted-foreground">
          Portfolio Maker helps you write resumes, cover letters and networking emails, and remembers where you applied.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/resume/create">Create a resume</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/job-matching">Search jobs</Link>
          </Button>
        </div>
      </section>

      <section className="border-t py-12">
        <h2>What you can do</h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="mb-1">{title}</h3>
                <p className="mb-0 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t py-12">
        <h2>Questions</h2>
        {questions.map(({ question, answer }) => (
          <details key={question} className="border-b py-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mb-0 mt-3 max-w-2xl text-muted-foreground">{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
