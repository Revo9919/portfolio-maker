"use client";

import { getCoverLetters } from '@/actions/cover-letter';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Download, Edit } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export default function DashboardCoverLetterCard() {
  const [coverLetters, setCoverLetters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadCoverLetters() {
      try {
        const data = await getCoverLetters();
        setCoverLetters(data);
      } catch (error) {
        console.error('Error loading cover letters:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadCoverLetters();
  }, []);

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="mr-2 text-primary" size={20} />
          Cover Letters
        </CardTitle>
        <CardDescription>Manage your professional cover letters</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-24 flex items-center justify-center">
            <div className="animate-pulse text-gray-500">Loading...</div>
          </div>
        ) : coverLetters.length > 0 ? (
          <div className="space-y-3">
            {coverLetters.slice(0, 3).map(coverLetter => (
              <div 
                key={coverLetter._id} 
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md"
              >
                <div className="truncate flex-1">
                  <p className="font-medium truncate">{coverLetter.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {coverLetter.company || 'Generic Cover Letter'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link 
                    href={`/dashboard/cover-letter/edit/${coverLetter._id}`}
                    className="flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-medium text-white bg-primary hover:bg-primary/90 transition-all shadow-sm"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Edit
                  </Link>
                  <Link 
                    href={`/dashboard/cover-letter/download/${coverLetter._id}`}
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
            <p className="text-muted-foreground mb-2">No cover letters created yet</p>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => router.push('/cover-letter/create')}
            >
              Create your first cover letter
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
          <Link href="/dashboard/cover-letter">View All</Link>
        </Button>
        <Button 
          size="sm" 
          asChild
        >
          <Link href="/cover-letter/create">
            <Plus className="mr-1 h-4 w-4" />
            New Cover Letter
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
