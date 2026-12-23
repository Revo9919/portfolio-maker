"use client";

import { getUserResumesFromDb } from '@/actions/resume';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Download, Edit } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export default function DashboardResumeCard() {
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadResumes() {
      try {
        const data = await getUserResumesFromDb();
        setResumes(data);
      } catch (error) {
        console.error('Error loading resumes:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadResumes();
  }, []);

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="mr-2 text-primary" size={20} />
          Recent Resumes
        </CardTitle>
        <CardDescription>Manage your professional resumes and CVs</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-24 flex items-center justify-center">
            <div className="animate-pulse text-gray-500">Loading...</div>
          </div>
        ) : resumes.length > 0 ? (
          <div className="space-y-3">
            {resumes.slice(0, 3).map(resume => (
              <div 
                key={resume._id} 
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md"
              >
                <div className="truncate flex-1">
                  <p className="font-medium truncate">{resume.title || 'Resume'}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    Updated {new Date(resume.updatedAt || resume.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link 
                    href={`/dashboard/resume/edit/${resume._id}`}
                    className="flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-medium text-white bg-primary hover:bg-primary/90 transition-all shadow-sm"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Edit
                  </Link>
                  <Link 
                    href={`/dashboard/resume/download/${resume._id}`}
                    className="flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-medium border border-border bg-background text-foreground hover:bg-muted transition-all shadow-sm"
                  >
                    <Download className="h-3.5 w-3.5 mr-1" />
                    Download
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-24 flex flex-col items-center justify-center">
            <p className="text-muted-foreground mb-2">No resumes created yet</p>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => router.push('/resume/create')}
            >
              Create your first resume
            </Button>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          size="sm" 
          asChild
        >
          <Link href="/dashboard/resume">View All</Link>
        </Button>
        <Button 
          size="sm" 
          asChild
        >
          <Link href="/resume/create">
            <Plus className="mr-1 h-4 w-4" />
            New Resume
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
