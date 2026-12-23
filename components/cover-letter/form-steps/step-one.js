"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { FormField } from '@/components/ui/form-field';
import { FileText, User, Mail, Phone, MapPin, Building, Briefcase, FileText as FileTextIcon, Sparkles } from 'lucide-react';
import React from 'react';

export default function StepOne({ 
  coverLetterData, 
  updateField, 
  onGenerateWithAI, 
  isGenerating,
  onNext 
}) {
  return (
    <div>
      <div className="mb-6">
        <FormField
          label="Cover Letter Title"
          htmlFor="title"
          required
          description="Give your cover letter a descriptive name for easy reference"
        >
          <div className="relative">
            <Input 
              id="title"
              placeholder="E.g., Software Developer Application - Google" 
              value={coverLetterData.title}
              onChange={(e) => updateField('title', e.target.value)}
              required
              className="border-gray-300 dark:border-gray-600 pl-10 focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </FormField>
      </div>

      <Tabs defaultValue="manual" className="mb-8">
        <TabsList className="grid w-full grid-cols-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
          <TabsTrigger 
            value="manual" 
            className="data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md py-3 font-medium transition-all duration-200 ease-in-out rounded-lg"
          >
            Manual Creation
          </TabsTrigger>
          <TabsTrigger 
            value="ai" 
            className="data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md py-3 font-medium transition-all duration-200 ease-in-out rounded-lg"
          >
            <Sparkles className="w-4 h-4 mr-2 inline-block" />
            AI-Assisted
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="manual" className="mt-6">
          {/* Personal Information Section */}
          <div className="mb-8 pb-6 border-b dark:border-gray-700">
            <h3 className="text-lg font-medium mb-4 text-primary">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Your Full Name"
                htmlFor="fullName"
                required
              >
                <div className="relative">
                  <Input 
                    id="fullName"
                    placeholder="John Doe" 
                    value={coverLetterData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    required
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Email Address"
                htmlFor="email"
                required
              >
                <div className="relative">
                  <Input 
                    id="email"
                    type="email"
                    placeholder="john@example.com" 
                    value={coverLetterData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    required
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>

              <FormField
                label="Phone Number"
                htmlFor="phone"
              >
                <div className="relative">
                  <Input 
                    id="phone"
                    placeholder="+1 (555) 123-4567" 
                    value={coverLetterData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Address"
                htmlFor="address"
              >
                <div className="relative">
                  <Input 
                    id="address"
                    placeholder="City, State" 
                    value={coverLetterData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
            </div>
          </div>
          
          {/* Recipient Information Section */}
          <div className="mb-8 pb-6 border-b dark:border-gray-700">
            <h3 className="text-lg font-medium mb-4 text-primary">Recipient Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Recipient Name"
                htmlFor="recipientName"
                description="The person who will receive your cover letter"
              >
                <div className="relative">
                  <Input 
                    id="recipientName"
                    placeholder="Jane Smith" 
                    value={coverLetterData.recipientName}
                    onChange={(e) => updateField('recipientName', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Recipient Title"
                htmlFor="recipientTitle"
              >
                <div className="relative">
                  <Input 
                    id="recipientTitle"
                    placeholder="Hiring Manager" 
                    value={coverLetterData.recipientTitle}
                    onChange={(e) => updateField('recipientTitle', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>

              <FormField
                label="Company Name"
                htmlFor="company"
              >
                <div className="relative">
                  <Input 
                    id="company"
                    placeholder="Google" 
                    value={coverLetterData.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Job Title"
                htmlFor="jobTitle"
              >
                <div className="relative">
                  <Input 
                    id="jobTitle"
                    placeholder="Software Engineer" 
                    value={coverLetterData.jobTitle}
                    onChange={(e) => updateField('jobTitle', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              type="button" 
              onClick={onNext}
              className="bg-primary hover:bg-primary/90 px-6 py-2.5 text-white rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
            >
              Next Step
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </TabsContent>
        
        <TabsContent value="ai" className="mt-6">
          {/* AI-Assisted - Personal Information Section */}
          <div className="mb-8 pb-6 border-b dark:border-gray-700">
            <h3 className="text-lg font-medium mb-4 text-primary">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Your Full Name"
                htmlFor="ai-fullName"
                required
              >
                <div className="relative">
                  <Input 
                    id="ai-fullName"
                    placeholder="John Doe" 
                    value={coverLetterData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    required
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Email Address"
                htmlFor="ai-email"
                required
              >
                <div className="relative">
                  <Input 
                    id="ai-email"
                    type="email"
                    placeholder="john@example.com" 
                    value={coverLetterData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    required
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>

              <FormField
                label="Phone Number"
                htmlFor="ai-phone"
              >
                <div className="relative">
                  <Input 
                    id="ai-phone"
                    placeholder="+1 (555) 123-4567" 
                    value={coverLetterData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Address"
                htmlFor="ai-address"
              >
                <div className="relative">
                  <Input 
                    id="ai-address"
                    placeholder="City, State" 
                    value={coverLetterData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
            </div>
          </div>
          
          {/* AI-Assisted - Job Information Section */}
          <div className="mb-8 pb-6 border-b dark:border-gray-700">
            <h3 className="text-lg font-medium mb-4 text-primary">Job Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <FormField
                label="Company Name"
                htmlFor="ai-company"
              >
                <div className="relative">
                  <Input 
                    id="ai-company"
                    placeholder="Google" 
                    value={coverLetterData.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
              
              <FormField
                label="Job Title"
                htmlFor="ai-jobTitle"
              >
                <div className="relative">
                  <Input 
                    id="ai-jobTitle"
                    placeholder="Software Engineer" 
                    value={coverLetterData.jobTitle}
                    onChange={(e) => updateField('jobTitle', e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-600"
                  />
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </FormField>
            </div>
            
            <FormField
              label="Job Description"
              htmlFor="ai-jobDescription"
              required
              description="For best results, include the full job description, requirements, and company details"
            >
              <div className="relative">
                <Textarea 
                  id="ai-jobDescription"
                  placeholder="Paste the job description here..." 
                  value={coverLetterData.jobDescription}
                  onChange={(e) => updateField('jobDescription', e.target.value)}
                  rows={8}
                  required
                  className="border-gray-300 dark:border-gray-600 resize-y pl-10"
                />
                <FileTextIcon className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
              </div>
            </FormField>
          </div>
          
          <div className="flex justify-end">
            <Button 
              type="button" 
              onClick={onGenerateWithAI}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <svg className="mr-2 h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Content...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate with AI
                </>
              )}
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
