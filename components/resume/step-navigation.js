"use client";

import React from 'react';

export default function StepNavigation({ currentStep, totalSteps, setStep, stepLabels }) {
    return (
        <div className="mb-6 overflow-x-auto">
            <div className="flex space-x-2 min-w-max pb-2">
                {stepLabels.map((label, index) => (
                    <button
                        key={index}
                        onClick={() => setStep(index + 1)}
                        className={`px-3 py-2 rounded-md text-sm font-medium flex items-center whitespace-nowrap ${currentStep === index + 1
                                ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                : 'text-gray-500 hover:bg-gray-100'
                            } transition-colors`}
                    >
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${currentStep === index + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                            }`}>
                            {index + 1}
                        </span>
                        <span className="hidden sm:inline">{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
