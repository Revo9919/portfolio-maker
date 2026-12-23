"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/ui/form-field';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { runAi } from '@/actions/ai';
import { AiButton } from '@/components/ui/ai-button';
import { newNames } from '@/lib/ai-text.mjs';

export default function StepSkills({ resumeData, updateField }) {
    const [skillInput, setSkillInput] = React.useState('');
    const [interestInput, setInterestInput] = React.useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isGeneratingInterests, setIsGeneratingInterests] = useState(false);
    const [aiContext, setAiContext] = useState(resumeData.skillsAiContext || '');

    const addSkill = (skill) => {
        if (!skill.trim()) return;

        const updatedSkills = [...resumeData.skills];
        updatedSkills.push({ name: skill.trim(), level: '' });
        updateField('skills', updatedSkills);
    };

    const addSkillFromInput = () => {
        if (!skillInput.trim()) return;
        addSkill(skillInput);
        setSkillInput('');
    };

    const removeSkill = (index) => {
        const updatedSkills = resumeData.skills.filter((_, i) => i !== index);
        updateField('skills', updatedSkills);
    };

    const addInterest = () => {
        if (!interestInput.trim()) return;

        const updatedInterests = [...(resumeData.interests || [])];
        updatedInterests.push(interestInput.trim());
        updateField('interests', updatedInterests);
        setInterestInput('');
    };

    const removeInterest = (index) => {
        const updatedInterests = (resumeData.interests || []).filter((_, i) => i !== index);
        updateField('interests', updatedInterests);
    };

    const handleSkillKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkillFromInput();
        }
    };

    const handleInterestKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addInterest();
        }
    }; 
    const background = () => [
        resumeData.title && `Resume title: ${resumeData.title}`,
        ...resumeData.experience.filter((exp) => exp.title).map((exp) => `Worked as ${exp.title}. ${(exp.summary || '').replace(/<[^>]+>/g, ' ')}`),
        ...(resumeData.projectExperience || []).filter((p) => p.title).map((p) => `Project ${p.title}. ${(p.description || '').replace(/<[^>]+>/g, ' ')}`),
        aiContext && `Notes: ${aiContext}`,
    ].filter(Boolean).join('\n');

    const handleGenerateWithAI = async () => {
        if (!background()) {
            toast.error('Add a resume title, some experience or notes first');
            return;
        }

        setIsGenerating(true);
        try {
            const answer = await runAi(`List up to 12 professional skills that this background shows, as one comma-separated line.\n${background()}`);
            updateField('skills', (skills) => [
                ...skills,
                ...newNames(skills.map((skill) => skill.name), answer.split(/[,\n]/)).slice(0, 12).map((name) => ({ name, level: '' })),
            ]);
            toast.success('Remove any skill that you do not have');
        } catch (error) {
            console.error(error);
            toast.error('No skills could be suggested. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleGenerateInterestsWithAI = async () => {
        if (!background()) {
            toast.error('Add a resume title, some experience or notes first');
            return;
        }

        setIsGeneratingInterests(true);
        try {
            const answer = await runAi(`Suggest 6 personal interests that somebody with this background might have, as one comma-separated line.\n${background()}`);
            updateField('interests', (interests) => [...interests, ...newNames(interests, answer.split(/[,\n]/)).slice(0, 6)]);
            toast.success('These are only ideas. Remove any that are not yours');
        } catch (error) {
            console.error(error);
            toast.error('No interests could be suggested. Please try again.');
        } finally {
            setIsGeneratingInterests(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Skills</h3>                <FormField
                    label="Add Skills"
                    htmlFor="skill"
                    description="Add your professional skills (e.g., JavaScript, Project Management, etc.)"
                >
                    <div className="flex gap-2">
                        <Input
                            id="skill"
                            placeholder="Add a skill"
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                        />
                        <Button
                            type="button"
                            onClick={addSkillFromInput}
                            aria-label="Add skill"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>                    <FormField
                        label="Additional Context for AI (Optional)"
                        htmlFor="skillsAiContext"
                        description="Add specific technologies, industries, or roles to improve skill suggestions"
                        className="mt-3"
                    >
                        <Input
                            id="skillsAiContext"
                            placeholder="E.g., React, backend development, cloud architecture, fintech industry"
                            value={aiContext}
                            onChange={(e) => {
                                setAiContext(e.target.value);
                                updateField('skillsAiContext', e.target.value);
                            }}
                            className="mb-2"
                        />
                    </FormField>

                    <AiButton onClick={handleGenerateWithAI} loading={isGenerating}>
                        Suggest skills with AI
                    </AiButton>
                </FormField>

                {resumeData.skills && resumeData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {resumeData.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-sm py-1 px-2">
                                {skill.name}
                                <button
                                    type="button"
                                    className="ml-2 text-gray-500 hover:text-gray-700"
                                    onClick={() => removeSkill(index)}
                                    aria-label={`Remove ${skill.name}`}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                )}
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-medium">Interests (Optional)</h3>                <FormField
                    label="Add Interests"
                    htmlFor="interest"
                    description="Add your personal interests (e.g., Photography, Hiking, etc.)"
                >
                    <div className="flex gap-2">
                        <Input
                            id="interest"
                            placeholder="Add an interest"
                            value={interestInput}
                            onChange={(e) => setInterestInput(e.target.value)}
                            onKeyDown={handleInterestKeyDown}
                        />
                        <Button
                            type="button"
                            onClick={addInterest}
                            aria-label="Add interest"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>

                    <AiButton onClick={handleGenerateInterestsWithAI} loading={isGeneratingInterests}>
                        Suggest interests with AI
                    </AiButton>
                </FormField>

                {resumeData.interests && resumeData.interests.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {resumeData.interests.map((interest, index) => (
                            <Badge key={index} variant="outline" className="text-sm py-1 px-2">
                                {interest}
                                <button
                                    type="button"
                                    className="ml-2 text-gray-500 hover:text-gray-700"
                                    onClick={() => removeInterest(index)}
                                    aria-label={`Remove ${interest}`}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
