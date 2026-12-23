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
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function StepProjects({ resumeData, updateField }) {
    const [isGenerating, setIsGenerating] = useState(false);

    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['clean']
        ],
    }; const addProject = () => {
        const projectExperience = resumeData.projectExperience || [];
        const updatedProjects = [...projectExperience, {
            title: '',
            organization: '',
            location: '',
            startDate: '',
            endDate: '',
            description: '',
            aiContext: ''
        }];
        updateField('projectExperience', updatedProjects);
    }; const removeProject = (index) => {
        if (!resumeData.projectExperience || resumeData.projectExperience.length <= 1) {
            updateField('projectExperience', []);
            return;
        }
        const updatedProjects = resumeData.projectExperience.filter((_, i) => i !== index);
        updateField('projectExperience', updatedProjects);
    };

    const updateProject = (index, field, value) => {
        const updatedProjects = [...(resumeData.projectExperience || [])];
        updatedProjects[index][field] = value;
        updateField('projectExperience', updatedProjects);
    }; 
    const handleGenerateWithAI = async (index) => {
        const { title, aiContext } = resumeData.projectExperience[index];
        if (!aiContext?.trim()) {
            toast.error('Add some notes about the project first');
            return;
        }

        setIsGenerating(true);
        try {
            const answer = readJson(await runAi(`Turn these notes into 3-4 resume bullet points about ${title ? `the project "${title}"` : 'a project'}.
Notes: ${aiContext}

Each bullet point is one sentence that starts with an action verb. Use only what the notes say.
Leave the other fields empty when the notes do not mention them.
Answer in JSON: {"bullets": ["..."], "title": "", "organization": ""}`));
            updateField('projectExperience', (list) => list.map((project, i) => i !== index ? project : {
                ...project,
                description: toBulletList(answer.bullets),
                title: project.title || answer.title || '',
                organization: project.organization || answer.organization || '',
            }));
        } catch (error) {
            console.error(error);
            toast.error('The description could not be written. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const projects = resumeData.projectExperience || [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Project Experience (Optional)</h3>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addProject}
                >
                    <Plus className="h-4 w-4 mr-1" /> Add Project
                </Button>
            </div>

            {projects.length === 0 ? (
                <div className="text-center py-6">
                    <p className="text-gray-500 mb-4">No project experience added yet.</p>
                    <Button onClick={addProject} variant="outline">
                        <Plus className="h-4 w-4 mr-2" /> Add Your First Project
                    </Button>
                </div>
            ) : (
                projects.map((project, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-4">
                        <div className="flex justify-between">
                            <h4 className="font-medium">Project {index + 1}</h4>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeProject(index)}
                            >
                                <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                label="Project Title"
                                htmlFor={`title-${index}`}
                            >
                                <Input
                                    id={`title-${index}`}
                                    placeholder="E-commerce Platform Redesign"
                                    value={project.title || ''}
                                    onChange={(e) => updateProject(index, 'title', e.target.value)}
                                />
                            </FormField>

                            <FormField
                                label="Organization/Client"
                                htmlFor={`organization-${index}`}
                            >
                                <Input
                                    id={`organization-${index}`}
                                    placeholder="Client Name or Personal Project"
                                    value={project.organization || ''}
                                    onChange={(e) => updateProject(index, 'organization', e.target.value)}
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
                                    placeholder="Jan 2022"
                                    value={project.startDate || ''}
                                    onChange={(e) => updateProject(index, 'startDate', e.target.value)}
                                />
                            </FormField>

                            <FormField
                                label="End Date"
                                htmlFor={`endDate-${index}`}
                            >
                                <Input
                                    id={`endDate-${index}`}
                                    placeholder="Mar 2022 or Present"
                                    value={project.endDate || ''}
                                    onChange={(e) => updateProject(index, 'endDate', e.target.value)}
                                />
                            </FormField>
                        </div>

                        <FormField
                            label="Location"
                            htmlFor={`location-${index}`}
                        >
                            <Input
                                id={`location-${index}`}
                                placeholder="Toronto, ON or Remote"
                                value={project.location || ''}
                                onChange={(e) => updateProject(index, 'location', e.target.value)}
                            />
                        </FormField>                        <FormField
                            label="Project Description"
                            htmlFor={`description-${index}`}
                            description="Use bullet points to highlight key contributions and technologies used"
                        >
                            <div className="min-h-[150px]">
                <ReactQuill
                                    theme="snow"
                                    modules={modules}
                                    value={project.description || ''}
                                    onChange={(content) => updateProject(index, 'description', content)}
                                    placeholder="• Designed and implemented user authentication system using React and Firebase"
                                />
                            </div>

                            <FormField
                                label="Additional Context for AI (Optional)"
                                htmlFor={`aiContext-${index}`}
                                description="Add extra details like technologies, outcomes, or challenges to improve AI generation"
                                className="mt-4"
                            >
                                <Input
                                    id={`aiContext-${index}`}
                                    placeholder="E.g., Used React, Node.js, MongoDB, increased user engagement by 30%"
                                    value={project.aiContext || ''}
                                    onChange={(e) => updateProject(index, 'aiContext', e.target.value)}
                                    className="mb-2"
                                />
                            </FormField>

                            <AiButton onClick={() => handleGenerateWithAI(index)} loading={isGenerating}>
                        Write with AI
                    </AiButton>
                        </FormField>
                    </div>
                ))
            )}
        </div>
    );
}
