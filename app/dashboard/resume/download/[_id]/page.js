"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { getResumeFromDb } from "@/actions/resume";
import ResumePreview from "@/components/resume/preview";
import ResumePDFExport from "@/components/resume/pdf-button";
import NextStepsCard from "@/components/resume/next-steps";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export default function DownloadPage({ params }) {
  // state
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      if (params?._id) {
        try {
          const data = await getResumeFromDb(params._id);
          setResume(data);
        } catch (error) {
          console.error("Failed to fetch resume:", error);
          toast.error("Failed to load resume");
        } finally {
          setLoading(false);
        }
      }
    };

    fetchResume();
  }, [params._id]);

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Skeleton className="h-[800px] w-full rounded-lg" />
      </div>
    );
  }

  if (!resume) {
    return <p className="container mx-auto py-8 px-4">This resume could not be found.</p>;
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">          <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Your resume is ready
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Download it as a PDF or print it</p>
        </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard/resume">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Resumes
              </Button>
            </Link>
          </div></div>

        <div className="bg-white dark:bg-gray-900 shadow-lg rounded-lg p-8 print-content border border-gray-200 dark:border-gray-700">
          <ResumePreview resume={resume} />
        </div>

        <div className="flex flex-wrap gap-3">
          <ResumePDFExport resume={resume} />
          <Button variant="outline" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
        </div>

        <NextStepsCard />

        <div className="mb-10"></div>
      </div>
    </div>
  );
}
