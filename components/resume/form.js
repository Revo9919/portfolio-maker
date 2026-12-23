"use client";

import { saveResumeToDb, updateResumeFromDb } from '@/actions/resume';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@clerk/nextjs';
import { AlertCircle, ChevronDown, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import StepEducation from './form-steps/step-education';
import StepExperience from './form-steps/step-experience';
import StepLeadership from './form-steps/step-leadership';
import StepPersonal from './form-steps/step-personal';
import StepProjects from './form-steps/step-projects';
import StepSkills from './form-steps/step-skills';
import StepSummary from './form-steps/step-summary';
import ResumePreview from './preview';
import StepNavigation from './step-navigation';

export default function ResumeForm({ existingResume }) {
    const router = useRouter();
    const { isSignedIn } = useUser();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [showMobilePreview, setShowMobilePreview] = useState(false);
    const [resumeData, setResumeData] = useState(
        existingResume || {
            title: '',
            name: '',
            email: '',
            phone: '',
            address: '',
            linkedin: '',
            summary: '',
            experience: [{
                title: '',
                company: '',
                address: '',
                startDate: '',
                endDate: '',
                summary: ''
            }],
            education: [{
                name: '',
                address: '',
                qualification: '',
                year: ''
            }],
            skills: [],
            projectExperience: [],
            leadershipExperience: [],
            interests: [],
            themeColor: '#3b82f6'
        }
    );
    const totalSteps = 7;
    const progressPercentage = (step / totalSteps) * 100;    // Define step labels for navigation
    const stepLabels = [
        "Personal Info",
        "Summary",
        "Experience",
        "Education",
        "Projects",
        "Leadership",
        "Skills"
    ];

    // The value can be a function of the current value, for changes that arrive after a wait.
    const updateField = (field, value) => {
        setResumeData((data) => ({ ...data, [field]: typeof value === 'function' ? value(data[field] || []) : value }));
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
            window.scrollTo(0, 0);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
            window.scrollTo(0, 0);
        }
    };

    const handleSubmit = async () => {
        if (!isSignedIn) {
            setError('Please sign in to save your resume');
            return;
        }
        if (!resumeData.title.trim() || !resumeData.name.trim()) {
            setError('Add a resume title and your name in the first step');
            return;
        }
        setIsSubmitting(true);
        setError(null);

        try {
            if (existingResume?._id) {
                await updateResumeFromDb(existingResume._id, resumeData);
                toast.success('Resume updated');
                router.replace('/dashboard/resume');
            } else {
                await saveResumeToDb(resumeData);
                toast.success('Resume created');
                router.replace('/dashboard/resume');
            }
        } catch (err) {
            console.error('Error saving resume:', err);
            setError('The resume could not be saved. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
            <div className="container mx-auto p-4 max-w-7xl">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {existingResume ? 'Edit Resume' : 'Create Resume'}
                        </h1>
                        <div className="md:hidden flex items-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowMobilePreview(true)}
                            >
                                <Eye className="mr-2 h-4 w-4" />
                                Preview
                            </Button>
                        </div>
                    </div>                {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-3 rounded-md mb-4 flex items-start">
                            <AlertCircle className="h-5 w-5 mr-2 mt-0.5" />
                            <div>{error}</div>
                        </div>
                    )}
                    <Progress value={progressPercentage} className="h-2 mb-4" />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                        <span>Step {step} of {totalSteps}</span>
                        <span>{Math.round(progressPercentage)}% complete</span>
                    </div>                <StepNavigation
                        currentStep={step}
                        totalSteps={totalSteps}
                        setStep={setStep}
                        stepLabels={stepLabels}
                    />
                </div>

                <div className="md:flex gap-6">
                    <div className={`md:w-1/2 ${showMobilePreview ? 'hidden md:block' : ''}`}>
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                            <div className="space-y-4">
                                {step === 1 && <StepPersonal resumeData={resumeData} updateField={updateField} />}

                                {step === 2 && (
                                    <div className="space-y-4">
                                        <StepSummary resumeData={resumeData} updateField={updateField} />
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-4">
                                        <StepExperience resumeData={resumeData} updateField={updateField} />
                                    </div>
                                )}

                                {step === 4 && <StepEducation resumeData={resumeData} updateField={updateField} />}
                                {step === 5 && <StepProjects resumeData={resumeData} updateField={updateField} />}
                                {step === 6 && <StepLeadership resumeData={resumeData} updateField={updateField} />}                                {step === 7 && (
                                    <div className="space-y-4">
                                        <StepSkills resumeData={resumeData} updateField={updateField} />
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between mt-6">
                                <Button
                                    variant="outline"
                                    onClick={handleBack}
                                    disabled={step === 1}
                                >
                                    Back
                                </Button>

                                {step < totalSteps ? (
                                    <Button onClick={handleNext}>Continue</Button>
                                ) : (
                                    <Button
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Saving...' : existingResume ? 'Update Resume' : 'Save Resume'}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={`md:w-1/2 ${showMobilePreview ? 'block' : 'hidden md:block'}`}>
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 relative">
                            {showMobilePreview && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="absolute top-2 right-2 md:hidden"
                                    onClick={() => setShowMobilePreview(false)}
                                >
                                    <ChevronDown className="h-4 w-4 mr-1" />
                                    Back to Form
                                </Button>
                            )}                        <div className="overflow-auto max-h-[80vh]">
                                <ResumePreview resume={resumeData} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
