"use client";
import React, { useEffect, useState } from "react";
import { getResumeFromDb } from "@/actions/resume";
import ResumeForm from "@/components/resume/form";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResumeEditPage() {
  const { _id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const data = await getResumeFromDb(_id);
        setResume(data);
      } catch (error) {
        console.error("Failed to fetch resume:", error);
      } finally {
        setLoading(false);
      }
    };

    if (_id) {
      fetchResume();
    }
  }, [_id]);
  if (loading) {
    return (
      <div className="bg-slate-50 dark:bg-gray-900 min-h-screen py-8">
        <div className="container mx-auto p-4 max-w-7xl">
          <Skeleton className="h-[600px] w-full rounded-lg" />
        </div>
      </div>
    );
  }
  if (!resume) {
    return <p className="container mx-auto px-4 py-8">This resume could not be loaded. Please go back and try again.</p>;
  }
  return (
    <div className="bg-slate-50 dark:bg-gray-900 min-h-screen py-8">
      <ResumeForm existingResume={resume} />
    </div>
  );
}
