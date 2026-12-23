"use client";

import { runAi } from '@/actions/ai';
import { AiButton } from '@/components/ui/ai-button';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { readJson, toBulletList } from '@/lib/ai-text.mjs';
import { Plus, Trash2 } from 'lucide-react';
import dynamic from "next/dynamic";
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import "react-quill/dist/quill.snow.css";

// Dynamic import for ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function StepExperience({ resumeData, updateField }) {
    const [isGenerating, setIsGenerating] = useState(false);

    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['clean']
        ],
    }; const addExperience = () => {
        const updatedExperience = [...resumeData.experience, {
            title: '',
            company: '',
            address: '',
            startDate: '',
            endDate: '',
            summary: '',
            aiContext: ''
        }];
        updateField('experience', updatedExperience);
    };

    const removeExperience = (index) => {
        if (resumeData.experience.length <= 1) return;
        const updatedExperience = resumeData.experience.filter((_, i) => i !== index);
        updateField('experience', updatedExperience);
    };

    const updateExperience = (index, field, value) => {
        const updatedExperience = [...resumeData.experience];
        updatedExperience[index][field] = value;
        updateField('experience', updatedExperience);
    }; 
    const handleGenerateWithAI = async (index) => {
        const { title, company, aiContext } = resumeData.experience[index];
        if (!title || !aiContext?.trim()) {
            toast.error('Add the job title and some notes about what you did first');
            return;
        }

        setIsGenerating(true);
        try {
            const answer = readJson(await runAi(`Turn these notes into 3-5 resume bullet points about work as ${title}${company ? ` at ${company}` : ''}.
Notes: ${aiContext}

Each bullet point is one sentence that starts with an action verb. Use only what the notes say.
Leave the other fields empty when the notes do not mention them.
Answer in JSON: {"bullets": ["..."], "startDate": "Jan 2020", "endDate": "Present", "location": ""}`));
            updateField('experience', (list) => list.map((exp, i) => i !== index ? exp : {
                ...exp,
                summary: toBulletList(answer.bullets),
                startDate: exp.startDate || answer.startDate || '',
                endDate: exp.endDate || answer.endDate || '',
                address: exp.address || answer.location || '',
            }));
        } catch (error) {
            console.error(error);
            toast.error('The bullet points could not be written. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Work Experience</h3>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addExperience}
                >
                    <Plus className="h-4 w-4 mr-1" /> Add Position
                </Button>
            </div>

            {resumeData.experience.map((exp, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-4">
                    <div className="flex justify-between">
                        <h4 className="font-medium">Position {index + 1}</h4>
                        {resumeData.experience.length > 1 && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeExperience(index)}
                            >
                                <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            label="Job Title"
                            htmlFor={`title-${index}`}
                            required
                        >
                            <Input
                                id={`title-${index}`}
                                placeholder="Software Developer"
                                value={exp.title}
                                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                            />
                        </FormField>

                        <FormField
                            label="Company"
                            htmlFor={`company-${index}`}
                            required
                        >
                            <Input
                                id={`company-${index}`}
                                placeholder="Company Name"
                                value={exp.company}
                                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                            />
                        </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            label="Start Date"
                            htmlFor={`startDate-${index}`}
                        >
                            <Input
                                id={`startDate-${index}`}
                                placeholder="Jan 2020"
                                value={exp.startDate}
                                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                            />
                        </FormField>

                        <FormField
                            label="End Date"
                            htmlFor={`endDate-${index}`}
                        >
                            <Input
                                id={`endDate-${index}`}
                                placeholder="Present"
                                value={exp.endDate}
                                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                            />
                        </FormField>
                    </div>                        <FormField
                        label="Location"
                        htmlFor={`address-${index}`}
                    >
                        <Input
                            id={`address-${index}`}
                            placeholder="Toronto, ON"
                            value={exp.address}
                            onChange={(e) => updateExperience(index, 'address', e.target.value)}
                        />
                    </FormField>

                    <FormField
                        label="Additional Context for AI (Optional)"
                        htmlFor={`aiContext-${index}`}
                        description="Add extra details to improve AI generation (skills, technologies, achievements)"
                    >
                        <Input
                            id={`aiContext-${index}`}
                            placeholder="E.g., Used Python, managed team of 5, increased revenue by 20%"
                            value={exp.aiContext || ''}
                            onChange={(e) => updateExperience(index, 'aiContext', e.target.value)}
                        />
                    </FormField><FormField
                        label="Responsibilities & Achievements"
                        htmlFor={`summary-${index}`}
                        description="Use bullet points to highlight key responsibilities and achievements"                    >
                        <div className="min-h-[150px]">
                <ReactQuill
                                theme="snow"
                                modules={modules}
                                value={exp.summary || ''}
                                onChange={(content) => updateExperience(index, 'summary', content)}
                                placeholder="• Led development of feature X resulting in 20% increase in user engagement"
                            />
                        </div><AiButton onClick={() => handleGenerateWithAI(index)} loading={isGenerating}>
                        Write with AI
                    </AiButton>
                    </FormField>
                </div>
            ))}
        </div>
    );
}
