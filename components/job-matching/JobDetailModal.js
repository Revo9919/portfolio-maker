"use client";

import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Briefcase, Clock, DollarSign, GraduationCap, MapPin } from "lucide-react";

export default function JobDetailModal({ job, isOpen, onClose }) {
    if (!job) return null;

    // Parse skills - handle both string and array formats
    const skillsList = typeof job.skills === 'string'
        ? job.skills.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0)
        : Array.isArray(job.skills)
            ? job.skills
            : [];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                <DialogHeader className="p-6 pb-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                {job.job_title}
                            </DialogTitle>
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center gap-1">
                                    <Briefcase className="h-4 w-4" />
                                    <span>{job.role}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    <span>{job.country}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{job.experience}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogHeader>

                <ScrollArea className="px-6 pb-6">
                    <div className="space-y-6">
                        {/* Job Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Experience */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Experience Level</h3>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 ml-7">{job.experience}</p>
                            </div>

                            {/* Salary */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Salary Range</h3>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 ml-7">{job.salary_range}</p>
                            </div>

                            {/* Role */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Role Type</h3>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 ml-7">{job.role}</p>
                            </div>

                            {/* Location */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-red-600 dark:text-red-400" />
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Location</h3>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 ml-7">{job.country}</p>
                            </div>
                        </div>

                        {/* Qualifications */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">Qualifications</h3>
                            </div>
                            <div className="ml-7">
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {job.qualifications}
                                </p>
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <div className="h-5 w-5 bg-primary rounded-full"></div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Required Skills</h3>
                            </div>
                            <div className="ml-7">
                                {skillsList.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {skillsList.map((skill, index) => (
                                            <Badge
                                                key={index}
                                                variant="secondary"
                                                className="px-3 py-1 text-sm bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                                            >
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                        {job.skills}
                                    </p>
                                )}                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}
