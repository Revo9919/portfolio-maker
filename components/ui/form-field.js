"use client";

import React from 'react';
import { cn } from "@/lib/utils";

export function FormField({
    label,
    htmlFor,
    description,
    error,
    className,
    required = false,
    children
}) {
    return (
        <div className={cn("space-y-2", className)}>
            {label && (
                <label
                    htmlFor={htmlFor}
                    className="block text-sm font-medium"
                >
                    {label}
                    {required && <span className="text-destructive ml-1">*</span>}
                </label>
            )}

            {children}

            {description && (
                <p className="text-xs text-muted-foreground">{description}</p>
            )}

            {error && (
                <p className="text-xs text-destructive">{error}</p>
            )}
        </div>
    );
}
