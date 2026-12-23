"use client";
import React, { useState, useEffect } from 'react';
import { getCoverLetters } from '@/actions/cover-letter';
import CoverLetterCard from '@/components/cards/cover-letter-card';
import SkeletonCard from '@/components/cards/skeleton-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Plus, Search, Filter, FileText } from 'lucide-react';

export default function DashboardCoverLetterPage() {
  const [coverLetters, setCoverLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    async function fetchCoverLetters() {
      try {
        const data = await getCoverLetters();
        setCoverLetters(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading cover letters:', error);
        setLoading(false);
      }
    }
    
    fetchCoverLetters();
  }, []);

  // Filter cover letters based on search query
  const filteredCoverLetters = coverLetters.filter(letter => 
    letter.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (letter.company && letter.company.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  // Sort cover letters based on selected option
  const sortedCoverLetters = [...filteredCoverLetters].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === 'alphabetical') {
      return a.title.localeCompare(b.title);
    } else if (sortBy === 'company') {
      const companyA = a.company || '';
      const companyB = b.company || '';
      return companyA.localeCompare(companyB);
    }
    return 0;
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header with improved visual hierarchy */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Your Cover Letters
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage and customize your professional cover letters
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard">
            <Button variant="outline" className="border-gray-300 dark:border-gray-700">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
            </Button>
          </Link>
          <Link href="/cover-letter/create">
            <Button className="bg-primary hover:bg-primary/90 shadow-sm hover:shadow transition-all">
              <Plus className="mr-2 h-4 w-4" /> Create New
            </Button>
          </Link>
        </div>
      </div>

      {/* Search and filter options */}
      {!loading && coverLetters.length > 0 && (
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search cover letters..."
                className="pl-10 pr-4 py-2 w-full rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select 
                className="pl-10 pr-8 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">Most Recent</option>
                <option value="alphabetical">A-Z</option>
                <option value="company">By Company</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Improved loading state */}
      {loading ? (
        <div>
          <div className="flex items-center justify-center mb-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="ml-3 text-gray-600 dark:text-gray-400">Loading your cover letters...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      ) : (
        <>
          {/* Empty state with improved visuals */}
          {coverLetters.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No cover letters yet</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">
                Create your first cover letter to showcase your qualifications and apply for jobs more effectively.
              </p>
              <Link href="/cover-letter/create">
                <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-md">
                  <Plus className="mr-2 h-4 w-4" /> Create Your First Cover Letter
                </Button>
              </Link>
            </div>
          ) : filteredCoverLetters.length === 0 ? (
            <div className="text-center py-12 px-4">
              <h3 className="text-lg font-medium mb-2">No matching cover letters</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button 
                variant="outline" 
                onClick={() => setSearchQuery('')}
              >
                Clear Search
              </Button>
            </div>
          ) : (
            /* Cover letters grid with improved spacing and responsive layout */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCoverLetters.map((coverLetter, index) => (
                <div 
                  key={coverLetter._id}
                  className="animate-fade-in-up"
                  style={{ 
                    animationDelay: `${index * 0.05}s`,
                    opacity: 0,
                    animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`
                  }}
                >
                  <CoverLetterCard
                    coverLetter={coverLetter}
                    isDashboard={true}
                    onDeleted={(id) => setCoverLetters((list) => list.filter((letter) => letter._id !== id))}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}
      
      {/* Add custom animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
