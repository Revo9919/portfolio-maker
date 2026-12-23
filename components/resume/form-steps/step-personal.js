"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/ui/form-field';
import { HexColorPicker } from "react-colorful";
import { User, Mail, Phone, MapPin, Linkedin, Palette } from 'lucide-react';

export default function StepPersonal({ resumeData, updateField }) {
    return (
        <div className="space-y-4">
            {/* Resume title - full width */}
            <FormField
                label="Resume Title"
                htmlFor="title"
                required
                description="Give your resume a name for easy reference"
            >
                <Input
                    id="title"
                    placeholder="E.g., Software Developer Resume"
                    value={resumeData.title}
                    onChange={(e) => updateField('title', e.target.value)}
                />
            </FormField>

            {/* 2-column layout for personal info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name - column 1 */}
                <FormField
                    label="Full Name"
                    htmlFor="name"
                    required
                    className="mb-0"
                >
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            id="name"
                            className="pl-10"
                            placeholder="John Doe"
                            value={resumeData.name}
                            onChange={(e) => updateField('name', e.target.value)}
                        />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Your name as it appears on your resume</p>
                </FormField>

                {/* Email - column 2 */}
                <FormField
                    label="Email Address"
                    htmlFor="email"
                    required
                    className="mb-0"
                >
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            id="email"
                            className="pl-10"
                            placeholder="johndoe@example.com"
                            value={resumeData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                        />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Your professional email address</p>
                </FormField>
            </div>

            {/* Another 2-column row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone - column 1 */}
                <FormField
                    label="Phone Number"
                    htmlFor="phone"
                    required
                    className="mb-0"
                >
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            id="phone"
                            className="pl-10"
                            placeholder="(123) 456-7890"
                            value={resumeData.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                        />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Your contact phone number</p>
                </FormField>

                {/* Location - column 2 */}
                <FormField
                    label="Location"
                    htmlFor="address"
                    className="mb-0"
                >
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            id="address"
                            className="pl-10"
                            placeholder="Toronto, ON"
                            value={resumeData.address}
                            onChange={(e) => updateField('address', e.target.value)}
                        />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">City and state/province</p>
                </FormField>
            </div>

            {/* LinkedIn - full width */}
            <FormField
                label="LinkedIn URL (Optional)"
                htmlFor="linkedin"
                description="Your LinkedIn profile URL or just 'LinkedIn Link'"
            >
                <div className="relative">
                    <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                        id="linkedin"
                        className="pl-10"
                        placeholder="LinkedIn Link"
                        value={resumeData.linkedin}
                        onChange={(e) => updateField('linkedin', e.target.value)}
                    />
                </div>
            </FormField>            <FormField
                label="Resume Theme Color"
                htmlFor="themeColor"
                description="Choose an accent color for section headers"
            >
                <div className="space-y-2">
                    <div className="flex flex-wrap gap-1 mb-2">
                        {['#3b82f6', '#0ea5e9', '#16a34a', '#ca8a04',
                            '#dc2626', '#9333ea', '#000000'].map((color) => (
                                <button
                                    key={color}
                                    type="button"
                                    className="w-5 h-5 rounded-full border border-gray-200 cursor-pointer"
                                    style={{ backgroundColor: color }}
                                    onClick={() => updateField('themeColor', color)}
                                    aria-label={`Select color ${color}`}
                                />
                            ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <div
                            className="w-6 h-6 rounded-full border border-gray-200 flex-shrink-0"
                            style={{ backgroundColor: resumeData.themeColor }}
                        />
                        <Input
                            id="themeColor"
                            className="flex-1 h-8 text-xs"
                            value={resumeData.themeColor}
                            onChange={(e) => updateField('themeColor', e.target.value)}
                        />

                        <details className="text-xs">
                            <summary className="cursor-pointer hover:text-primary p-1 border border-gray-200 rounded-md">Custom color</summary>
                            <div className="absolute mt-2 p-2 border border-gray-100 shadow-md rounded-md bg-white z-10">
                                <HexColorPicker
                                    color={resumeData.themeColor}
                                    onChange={(color) => updateField('themeColor', color)}
                                    className="w-[200px] h-[120px]"
                                />
                            </div>
                        </details>
                    </div>

                    <div className="text-xs text-gray-400 flex items-center">
                        <span className="font-semibold ml-1" style={{ color: resumeData.themeColor }}>SECTION HEADER</span>
                        <span className="mx-1">sample</span>
                    </div>
                </div>
            </FormField>
        </div>
    );
}
