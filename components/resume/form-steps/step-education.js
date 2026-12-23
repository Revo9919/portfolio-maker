"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/ui/form-field';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { runAi } from '@/actions/ai';
import { AiButton } from '@/components/ui/ai-button';
import { readJson } from '@/lib/ai-text.mjs';

export default function StepEducation({ resumeData, updateField }) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiContext, setAiContext] = useState(resumeData.educationAiContext || '');

    const addEducation = () => {
        const updatedEducation = [...resumeData.education, {
            name: '',
            address: '',
            qualification: '',
            year: '',
            aiContext: ''
        }];
        updateField('education', updatedEducation);
    };

    const removeEducation = (index) => {
        if (resumeData.education.length <= 1) return;
        const updatedEducation = resumeData.education.filter((_, i) => i !== index);
        updateField('education', updatedEducation);
    };

    const updateEducation = (index, field, value) => {
        const updatedEducation = [...resumeData.education];
        updatedEducation[index][field] = value;
        updateField('education', updatedEducation);
    };    
    const handleGenerateWithAI = async () => {
        if (!aiContext.trim()) {
            toast.error('Describe your education first');
            return;
        }

        setIsGenerating(true);
        try {
            const entries = readJson(await runAi(`List the education entries that these notes describe, newest first.
Notes: ${aiContext}

Leave a field empty when the notes do not mention it.
Answer in JSON: [{"name": "school", "qualification": "degree or certificate", "address": "city", "year": "2020"}]`));
            updateField('education', (list) => [...list.filter((edu) => edu.name || edu.qualification), ...entries.map(({ name = '', qualification = '', address = '', year = '' }) => (
                { name, qualification, address, year: String(year) }
            ))]);
        } catch (error) {
            console.error(error);
            toast.error('The notes could not be read. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">            <div className="flex justify-between items-center">            <h3 className="text-lg font-medium">Education</h3>
            <div className="flex gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addEducation}
                >
                    <Plus className="h-4 w-4 mr-1" /> Add Education
                </Button>
                <AiButton onClick={handleGenerateWithAI} loading={isGenerating}>
                        Fill in from my notes
                    </AiButton>
            </div>
        </div>

            <FormField
                label="Additional Context for AI (Optional)"
                htmlFor="educationAiContext"
                description="Add details to improve education suggestions (desired field of study, career goals)"
            >
                <Input
                    id="educationAiContext"
                    placeholder="E.g., Computer Science background with focus on AI, graduated in last 5 years"
                    value={aiContext}
                    onChange={(e) => {
                        setAiContext(e.target.value);
                        updateField('educationAiContext', e.target.value);
                    }}
                    className="mb-2"
                />
            </FormField>

            {resumeData.education.map((edu, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-4">
                    <div className="flex justify-between">
                        <h4 className="font-medium">Education {index + 1}</h4>
                        {resumeData.education.length > 1 && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeEducation(index)}
                            >
                                <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            label="Institution Name"
                            htmlFor={`name-${index}`}
                            required
                        >
                            <Input
                                id={`name-${index}`}
                                placeholder="University of Toronto"
                                value={edu.name}
                                onChange={(e) => updateEducation(index, 'name', e.target.value)}
                            />
                        </FormField>

                        <FormField
                            label="Degree/Qualification"
                            htmlFor={`qualification-${index}`}
                            required
                        >
                            <Input
                                id={`qualification-${index}`}
                                placeholder="Bachelor of Science in Computer Science"
                                value={edu.qualification}
                                onChange={(e) => updateEducation(index, 'qualification', e.target.value)}
                            />
                        </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            label="Location"
                            htmlFor={`address-${index}`}
                        >
                            <Input
                                id={`address-${index}`}
                                placeholder="Toronto, ON"
                                value={edu.address}
                                onChange={(e) => updateEducation(index, 'address', e.target.value)}
                            />
                        </FormField>

                        <FormField
                            label="Graduation Year"
                            htmlFor={`year-${index}`}
                        >
                            <Input
                                id={`year-${index}`}
                                placeholder="2023"
                                value={edu.year}
                                onChange={(e) => updateEducation(index, 'year', e.target.value)}
                            />
                        </FormField>
                    </div>
                </div>
            ))}
        </div>
    );
}
