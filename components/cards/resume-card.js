"use client";

import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { MoreVertical, Eye, FileText, Trash, PenLine, Download, Calendar, Briefcase } from 'lucide-react';
import { useResume } from "@/context/resume";
import { useState } from "react";
import Link from 'next/link';
import { useConfirmDialog } from "@/components/ui/confirm-dialog";

export default function ResumeCard({ resume, isDashboard }) {
  // context
  const { deleteResume } = useResume();
  const [isDeleting, setIsDeleting] = useState(false);
  const { openConfirmDialog, ConfirmDialog } = useConfirmDialog();
  
  const handleDelete = async () => {
    const confirmed = await openConfirmDialog({
      title: "Delete Resume",
      description: "Are you sure you want to delete this resume? This action cannot be undone.",
      confirmText: "Delete Resume",
      cancelText: "Cancel",
      icon: <Trash className="h-6 w-6 text-destructive mr-2" />,
    });
    
    if (confirmed) {
      setIsDeleting(true);
      await deleteResume(resume._id); // shows its own error message
      setIsDeleting(false);
    }
  };

  // Create appropriate links based on whether we're in the dashboard or not
  const viewLink = `/resume/${resume._id}`;
  const editLink = isDashboard 
    ? `/dashboard/resume/edit/${resume._id}` 
    : `/resume/edit/${resume._id}`;
  const downloadLink = isDashboard 
    ? `/dashboard/resume/download/${resume._id}` 
    : `/resume/download/${resume._id}`;
  
  // Format date
  const formatDate = (date) => {
    if (!date) return "No date";
    
    const dateObject = new Date(date);
    
    if (isNaN(dateObject)) {
      return "Invalid date";
    }
    
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    }).format(dateObject);
  };
  
  // Get company name from experience if available
  const getCompanyName = () => {
    if (resume.experience && resume.experience.length > 0) {
      return resume.experience[0].company || "No company listed";
    }
    return "No company listed";
  };

  // Get resume summary preview
  const getSummaryPreview = () => {
    if (!resume.summary) {
      return "No summary available";
    }
    
    // Strip HTML tags from summary content
    const stripHtmlTags = (html) => {
      if (!html) return "";
      // Create a temporary div to extract text from HTML
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;
      // Get text content only, without any HTML tags
      return tempDiv.textContent || tempDiv.innerText || "";
    };
    
    const cleanedContent = stripHtmlTags(resume.summary);
    const trimmedContent = cleanedContent.substring(0, 200);
    
    return trimmedContent.length < cleanedContent.length 
      ? `${trimmedContent}...` 
      : trimmedContent;
  };

  return (
    <>
      <ConfirmDialog />
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 group">
        {/* Card accent line - use the resume theme color if available */}
        <div 
          className="h-1.5" 
          style={{ backgroundColor: resume?.themeColor || 'var(--primary)' }}
        ></div>
        
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 dark:bg-primary/20 p-3 rounded-full">
                <FileText className="w-5 h-5 text-primary dark:text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-xl truncate max-w-[220px] group-hover:text-primary transition-colors">
                  {resume.title || resume.name || "Untitled Resume"}
                </h3>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  {formatDate(resume.createdAt)}
                </div>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[180px]">
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href={viewLink} className="flex w-full">
                    <Eye className="mr-2 h-4 w-4" /> View
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href={editLink} className="flex w-full">
                    <PenLine className="mr-2 h-4 w-4" /> Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href={downloadLink} className="flex w-full">
                    <Download className="mr-2 h-4 w-4" /> Download
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={handleDelete} 
                  className="text-red-600 dark:text-red-400 cursor-pointer"
                  disabled={isDeleting}
                >
                  <Trash className="mr-2 h-4 w-4" /> {isDeleting ? "Deleting..." : "Delete"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="mt-4 flex items-center">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 font-medium">
              <Briefcase className="w-3.5 h-3.5 mr-1.5 text-gray-500 dark:text-gray-400" />
              <span className="truncate max-w-[180px]">
                {resume.job || getCompanyName()}
              </span>
            </div>
          </div>
          
          {/* Document Preview Section with improved styling */}
          <div className="mt-4 border border-gray-100 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/50">
            <div className="max-h-28 overflow-y-auto prose prose-sm dark:prose-invert">
              <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-4 whitespace-pre-line">
                {getSummaryPreview()}
              </p>
            </div>
            <div className="mt-3 text-right">
              <Link 
                href={viewLink}
                className="text-xs text-primary hover:text-primary/80 font-medium inline-flex items-center group"
              >
                <Eye className="h-3 w-3 mr-1.5 transition-transform group-hover:scale-110" />
                View Full Document
              </Link>
            </div>
          </div>
        </div>
        
        {/* Action buttons with improved styling */}
        <div className="bg-gray-50 dark:bg-gray-900/70 px-6 py-3 flex justify-between border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" 
              asChild
            >
              <Link href={viewLink}>
                <Eye className="mr-1.5 h-4 w-4" /> View
              </Link>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" 
              asChild
            >
              <Link href={editLink}>
                <PenLine className="mr-1.5 h-4 w-4" /> Edit
              </Link>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" 
              asChild
            >
              <Link href={downloadLink}>
                <Download className="mr-1.5 h-4 w-4" /> Download
              </Link>
            </Button>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-900/20"
          >
            <Trash className="mr-1.5 h-4 w-4" /> {isDeleting ? "..." : "Delete"}
          </Button>
        </div>
      </div>
    </>
  );
}
