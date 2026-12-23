"use client";

import { runAi } from '@/actions/ai';
import { AiButton } from '@/components/ui/ai-button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { toParagraph } from '@/lib/ai-text.mjs';
import dynamic from "next/dynamic";
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import "react-quill/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill"), {
    ssr: false,
    loading: () => <p>Loading editor...</p>
});

export default function StepSummary({ resumeData, updateField }) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiContext, setAiContext] = useState(resumeData.summaryAiContext || '');

    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['clean']
        ],
    }; 
    const handleGenerateWithAI = async () => {
        const experience = resumeData.experience
            .filter((exp) => exp.title)
            .map((exp) => `${exp.title}${exp.company ? ` at ${exp.company}` : ''}`)
            .join(', ');
        if (!aiContext.trim() && !experience) {
            toast.error('Add some notes about yourself first');
            return;
        }

        setIsGenerating(true);
        try {
            const response = await runAi(`Write a professional summary of 3-4 sentences for the resume of ${resumeData.name || 'the user'}.
Resume title: ${resumeData.title}
Experience: ${experience || 'not given'}
Notes from the user: ${aiContext || 'none'}`);
            updateField('summary', toParagraph(response));
        } catch (error) {
            console.error(error);
            toast.error('The summary could not be written. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-4">            <FormField
            label="Professional Summary"
            htmlFor="summary"
            description="Write a concise summary of your professional background and career objectives"
        >
            <div className="min-h-[200px]">
                <ReactQuill
                    theme="snow"
                    modules={modules}
                    value={resumeData.summary || ''}
                    onChange={(content) => updateField('summary', content)}
                    placeholder="Write a professional summary highlighting your key qualifications and career goals..."
                />
            </div>

            <FormField
                label="Additional Context for AI (Optional)"
                htmlFor="summaryAiContext"
                description="Add details to help generate a better summary (skills, years of experience, career goals)"
            >
                <Input
                    id="summaryAiContext"
                    placeholder="E.g., 5+ years experience in web development, strong in React, seeking leadership role"
                    value={aiContext}
                    onChange={(e) => {
                        setAiContext(e.target.value);
                        updateField('summaryAiContext', e.target.value);
                    }}
                    className="mb-2"
                />
            </FormField>

            <AiButton onClick={handleGenerateWithAI} loading={isGenerating}>
                        Write with AI
                    </AiButton>
        </FormField>
        </div>
    );
}
