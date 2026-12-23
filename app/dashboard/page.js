"use client";
import { getDashboardCounts } from "@/actions/dashboard";
import DashboardCoverLetterCard from "@/components/cards/dashboard-cover-letter-card";
import DashboardNetworkingEmailCard from "@/components/cards/dashboard-networking-email-card";
import DashboardResumeCard from "@/components/cards/dashboard-resume-card";
import { Button } from "@/components/ui/button";
import { Briefcase, Calendar, CheckSquare, FileText, Mail, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { key: "resumes", title: "Resumes", icon: FileText, href: "/dashboard/resume" },
  { key: "coverLetters", title: "Cover letters", icon: FileText, href: "/dashboard/cover-letter" },
  { key: "emails", title: "Networking emails", icon: Mail, href: "/dashboard/networking-email" },
  { key: "applications", title: "Applications", icon: Briefcase, href: "/dashboard/applications" },
  { key: "events", title: "Upcoming events", icon: Calendar, href: "/dashboard/calendar" },
];

const statuses = ["Applied", "Interviewing", "Offered", "Rejected", "Withdrawn"];

export default function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getDashboardCounts().then(setCounts).catch((error) => {
      console.error(error);
      setFailed(true);
    });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="mb-0">Dashboard</h1>
        <div className="flex flex-wrap gap-2">
          <Button asChild><Link href="/resume/create">New resume</Link></Button>
          <Button asChild variant="outline"><Link href="/cover-letter/create">New cover letter</Link></Button>
          <Button asChild variant="outline"><Link href="/networking-email/create">New email</Link></Button>
        </div>
      </div>

      {failed && <p role="alert" className="text-destructive">Your numbers could not be loaded. Please reload the page.</p>}

      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {sections.map(({ key, title, icon: Icon, href }) => (
          <Link key={key} href={href} className="card p-4 hover:border-primary">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className="h-4 w-4" aria-hidden="true" /> {title}
            </span>
            <span className="mt-2 block text-2xl font-semibold">{counts ? counts[key] : "–"}</span>
          </Link>
        ))}
      </div>

      <h2>Recent documents</h2>
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DashboardResumeCard />
        <DashboardCoverLetterCard />
        <DashboardNetworkingEmailCard />
      </div>

      <h2>Applications by status</h2>
      <dl className="card mb-10 grid grid-cols-2 gap-4 p-4 sm:grid-cols-5">
        {statuses.map((status) => (
          <div key={status}>
            <dt className="text-sm text-muted-foreground">{status}</dt>
            <dd className="text-xl font-semibold">{counts ? counts.byStatus[status] || 0 : "–"}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-6">
        <Link href="/dashboard/todo-list" className="flex items-center gap-2 text-primary hover:underline">
          <CheckSquare className="h-4 w-4" aria-hidden="true" /> To-do lists
        </Link>
        <Link href="/dashboard/profile" className="flex items-center gap-2 text-primary hover:underline">
          <User className="h-4 w-4" aria-hidden="true" /> Profile and account
        </Link>
      </div>
    </div>
  );
}
