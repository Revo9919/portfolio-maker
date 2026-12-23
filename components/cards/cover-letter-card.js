"use client";

import { deleteCoverLetter } from '@/actions/cover-letter';
import { Button } from '@/components/ui/button';
import { useConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { formatDate } from '@/lib/utils';
import { Briefcase, Calendar, Download, Eye, FileText, MoreVertical, PenLine, Trash } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CoverLetterCard({ coverLetter, isDashboard, onDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { openConfirmDialog, ConfirmDialog } = useConfirmDialog();
  
  const handleDelete = async () => {
    const confirmed = await openConfirmDialog({
      title: "Delete Cover Letter",
      description: "Are you sure you want to delete this cover letter? This action cannot be undone.",
      confirmText: "Delete Cover Letter",
      cancelText: "Cancel",
      icon: <Trash className="h-6 w-6 text-destructive mr-2" />,
    });
    
    if (confirmed) {
      setIsDeleting(true);
      try {
        await deleteCoverLetter(coverLetter._id);
        onDeleted(coverLetter._id);
      } catch (error) {
        console.error("Error deleting cover letter:", error);
        setIsDeleting(false);
      }
    }
  };

  // Create appropriate links based on whether we're in the dashboard or not
  const viewLink = `/cover-letter/${coverLetter._id}`;
  const editLink = isDashboard 
    ? `/dashboard/cover-letter/edit/${coverLetter._id}` 
    : `/cover-letter/edit/${coverLetter._id}`;
  const downloadLink = isDashboard 
    ? `/dashboard/cover-letter/download/${coverLetter._id}` 
    : `/cover-letter/download/${coverLetter._id}`;
    
  // Format the content preview - extract content from the actual fields available in the cover letter model
  const getContentPreview = () => {
    if (!coverLetter.introduction && !coverLetter.body && !coverLetter.conclusion) {
      return "No content available";
    }
    
    // Concatenate the available content fields and limit the preview length
    const content = [
      coverLetter.introduction || '',
      coverLetter.body || '',
      coverLetter.conclusion || ''
    ].join(' ').trim();
    
    const trimmedContent = content.substring(0, 200);
    
    return trimmedContent.length < content.length 
      ? `${trimmedContent}...` 
      : trimmedContent;
  };

  return (
    <>
      <ConfirmDialog />
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 group">
        {/* Card accent line */}
        <div className="h-1.5 bg-primary"></div>
        
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 dark:bg-primary/20 p-3 rounded-full">
                <FileText className="w-5 h-5 text-primary dark:text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-xl truncate max-w-[220px] group-hover:text-primary transition-colors">
                  {coverLetter.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  {formatDate(coverLetter.createdAt)}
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
                {coverLetter.company ? coverLetter.company : 'Generic cover letter'}
              </span>
            </div>
          </div>
          
          {/* Document Preview Section with improved styling */}
          <div className="mt-4 border border-gray-100 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/50">
            <div className="max-h-28 overflow-y-auto prose prose-sm dark:prose-invert">
              <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-4 whitespace-pre-line">
                {getContentPreview()}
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
