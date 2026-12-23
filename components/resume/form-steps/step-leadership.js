"use client";

import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Plus, Trash2 } from 'lucide-react';
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function StepLeadership({ resumeData, updateField }) {
    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['clean']
        ],
    };

    const addLeadership = () => {
        const leadershipExperience = resumeData.leadershipExperience || [];
        const updatedLeadership = [...leadershipExperience, {
            title: '',
            organization: '',
            location: '',
            startDate: '',
            endDate: '',
            description: ''
        }];
        updateField('leadershipExperience', updatedLeadership);
    };

    const removeLeadership = (index) => {
        if (!resumeData.leadershipExperience || resumeData.leadershipExperience.length <= 1) {
            updateField('leadershipExperience', []);
            return;
        }
        const updatedLeadership = resumeData.leadershipExperience.filter((_, i) => i !== index);
        updateField('leadershipExperience', updatedLeadership);
    };

    const updateLeadership = (index, field, value) => {
        const updatedLeadership = [...(resumeData.leadershipExperience || [])];
        updatedLeadership[index][field] = value;
        updateField('leadershipExperience', updatedLeadership);
    };

    const leadershipExperience = resumeData.leadershipExperience || [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Leadership Experience (Optional)</h3>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addLeadership}
                >
                    <Plus className="h-4 w-4 mr-1" /> Add Leadership Role
                </Button>
            </div>

            {leadershipExperience.length === 0 ? (
                <div className="text-center py-6">
                    <p className="text-gray-500 mb-4">No leadership experience added yet.</p>
                    <Button onClick={addLeadership} variant="outline">
                        <Plus className="h-4 w-4 mr-2" /> Add Your First Leadership Role
                    </Button>
                </div>
            ) : (
                leadershipExperience.map((leadership, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-4">
                        <div className="flex justify-between">
                            <h4 className="font-medium">Leadership Role {index + 1}</h4>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeLeadership(index)}
                            >
                                <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                label="Title/Position"
                                htmlFor={`title-${index}`}
                            >
                                <Input
                                    id={`title-${index}`}
                                    placeholder="Team Lead"
                                    value={leadership.title || ''}
                                    onChange={(e) => updateLeadership(index, 'title', e.target.value)}
                                />
                            </FormField>

                            <FormField
                                label="Organization"
                                htmlFor={`organization-${index}`}
                            >
                                <Input
                                    id={`organization-${index}`}
                                    placeholder="Community Organization or Company"
                                    value={leadership.organization || ''}
                                    onChange={(e) => updateLeadership(index, 'organization', e.target.value)}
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
                                    value={leadership.startDate || ''}
                                    onChange={(e) => updateLeadership(index, 'startDate', e.target.value)}
                                />
                            </FormField>

                            <FormField
                                label="End Date"
                                htmlFor={`endDate-${index}`}
                            >
                                <Input
                                    id={`endDate-${index}`}
                                    placeholder="Mar 2022 or Present"
                                    value={leadership.endDate || ''}
                                    onChange={(e) => updateLeadership(index, 'endDate', e.target.value)}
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
                                value={leadership.location || ''}
                                onChange={(e) => updateLeadership(index, 'location', e.target.value)}
                            />
                        </FormField>                        <FormField
                            label="Responsibilities & Achievements"
                            htmlFor={`description-${index}`}
                            description="Use bullet points to highlight key leadership accomplishments"
                        >
                            <div className="min-h-[150px]">
                <ReactQuill
                                    theme="snow"
                                    modules={modules}
                                    value={leadership.description || ''}
                                    onChange={(content) => updateLeadership(index, 'description', content)}
                                    placeholder="• Led a cross-functional team of 8 members to deliver projects on time and within budget
• Organized community outreach program that increased member engagement by 35%
• Mentored 5 junior team members, resulting in improved team performance"
                                />
                            </div>
                        </FormField>
                    </div>
                ))
            )}
        </div>
    );
}
