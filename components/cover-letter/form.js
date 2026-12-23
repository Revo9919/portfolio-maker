"use client";

import { createCoverLetter, updateCoverLetter } from '@/actions/cover-letter';
import { useUser } from '@clerk/nextjs';
import { useCoverLetter } from '@/context/cover-letter';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CoverLetterPreview from './preview';
import StepOne from './form-steps/step-one';
import StepTwo from './form-steps/step-two';
import { toast } from 'react-hot-toast';
import { AlertCircle, Eye, ChevronDown } from 'lucide-react';

export default function CoverLetterForm({ existingCoverLetter }) {
  const router = useRouter();
  const { isSignedIn } = useUser();
  const { generateCoverLetterWithAI, isGenerating } = useCoverLetter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [coverLetterData, setCoverLetterData] = useState(
    existingCoverLetter || {
      title: '',
      recipientName: '',
      recipientTitle: '',
      company: '',
      jobTitle: '',
      introduction: '',
      body: '',
      conclusion: '',
      signature: 'Sincerely,',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      useAI: false,
      jobDescription: '',
    }
  );

  const updateField = (field, value) => {
    setError(null);
    setCoverLetterData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    // Check for required fields according to the schema
    if (!coverLetterData.title) {
      setError("Title is required");
      return false;
    }
    
    if (!coverLetterData.fullName) {
      setError("Full name is required");
      return false;
    }
    
    if (!coverLetterData.email) {
      setError("Email is required");
      return false;
    }
    
    if (!coverLetterData.introduction) {
      setError("Introduction is required");
      return false;
    }
    
    if (!coverLetterData.body) {
      setError("Body content is required");
      return false;
    }
    
    if (!coverLetterData.conclusion) {
      setError("Conclusion is required");
      return false;
    }
    
    return true;
  };

  const handleGenerateWithAI = async () => {
    if (!coverLetterData.jobDescription || !coverLetterData.fullName) {
      setError("Please provide your name and a job description for AI generation");
      return;
    }
    
    setError(null);
    
    try {
      const generatedContent = await generateCoverLetterWithAI({
        jobDescription: coverLetterData.jobDescription,
        fullName: coverLetterData.fullName,
        jobTitle: coverLetterData.jobTitle,
        company: coverLetterData.company,
        recipientName: coverLetterData.recipientName,
        recipientTitle: coverLetterData.recipientTitle,
        phone: coverLetterData.phone,
        email: coverLetterData.email,
        address: coverLetterData.address
      });
      
      setCoverLetterData(prev => ({
        ...prev,
        ...generatedContent
      }));
      
      setStep(2);
    } catch (error) {
      console.error("Error generating cover letter:", error);
      setError("The cover letter could not be written. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isSignedIn) {
      setError('Please sign in to save your cover letter');
      return;
    }
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      if (existingCoverLetter) {
        await updateCoverLetter(existingCoverLetter._id, coverLetterData);
      } else {
        await createCoverLetter(coverLetterData);
      }
      
      toast.success(`Cover letter ${existingCoverLetter ? 'updated' : 'created'}`);
      router.push('/dashboard/cover-letter');
      
    } catch (error) {
      console.error("Error saving cover letter:", error);
      setError("The cover letter could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8">
      {/* Progress indicator with improved styling */}
      <Progress 
        value={step === 1 ? 50 : 100} 
        className="h-2 mb-8" 
      />
      
      {/* Error message with improved styling */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg flex items-start">
          <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}
      
      {/* Mobile preview toggle */}
      <div className="lg:hidden mb-6">
        <Button 
          type="button"
          variant="outline" 
          onClick={() => setShowMobilePreview(!showMobilePreview)}
          className="w-full flex justify-between items-center text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
        >
          <div className="flex items-center">
            <Eye className="mr-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span>{showMobilePreview ? 'Hide Preview' : 'Show Preview'}</span>
          </div>
          <ChevronDown className={`h-4 w-4 transition-transform ${showMobilePreview ? 'rotate-180' : ''}`} />
        </Button>
      </div>
      
      {/* Mobile preview */}
      {showMobilePreview && (
        <div className="mb-6 lg:hidden border rounded-lg p-4 bg-gray-50 dark:bg-gray-900/50 shadow-inner overflow-auto max-h-[400px]">
          <CoverLetterPreview coverLetter={coverLetterData} />
        </div>
      )}
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form (Left Side) - improved spacing and width */}
        <div className="w-full lg:w-1/2">
          <form onSubmit={handleSubmit}>
            {step === 1 ? (
              <StepOne 
                coverLetterData={coverLetterData}
                updateField={updateField}
                onGenerateWithAI={handleGenerateWithAI}
                isGenerating={isGenerating}
                onNext={() => setStep(2)}
              />
            ) : (
              <StepTwo 
                coverLetterData={coverLetterData}
                updateField={updateField}
                onBack={() => setStep(1)}
              />
            )}
            
            {step === 2 && (
              <div className="mt-8 flex flex-col sm:flex-row sm:justify-between gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep(1)}
                  disabled={isSubmitting}
                  className="border-gray-300 dark:border-gray-600"
                >
                  Back to Previous Step
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary/90 shadow-sm hover:shadow transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : existingCoverLetter ? 'Update Cover Letter' : 'Create Cover Letter'}
                </Button>
              </div>
            )}
          </form>
        </div>
        
        {/* Live Preview (Right Side) - Hidden on mobile unless toggled */}
        <div className="w-full lg:w-1/2 hidden lg:block">
          <div className="sticky top-6">
            <div className="flex items-center mb-4">
              <h2 className="text-xl font-semibold flex items-center text-gray-900 dark:text-gray-100">
                <Eye className="h-5 w-5 mr-2 text-primary" />
                Live Preview
              </h2>
            </div>
            
            <div className="relative">
              {/* Paper-like styling for the preview */}
              <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg transform rotate-1 opacity-60 dark:opacity-30"></div>
              
              {/* Actual preview with scroll capability */}
              <div className="border rounded-lg bg-white dark:bg-gray-900 shadow-md relative">
                <div className="overflow-auto p-6 max-h-[700px] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
                  <CoverLetterPreview coverLetter={coverLetterData} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white dark:from-gray-900 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
