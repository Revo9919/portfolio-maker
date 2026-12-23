import React from 'react';
import { cn } from "@/lib/utils";

export function LoadingSkeleton({ className, count = 1, height = '1rem' }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "animate-pulse rounded-md bg-muted/70",
            className
          )}
          style={{ height }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export function CardSkeleton({ className }) {
  return (
    <div className={cn("card p-5 space-y-4", className)}>
      <LoadingSkeleton height="2rem" />
      <LoadingSkeleton count={3} />
      <div className="flex justify-between items-center pt-2">
        <LoadingSkeleton className="w-1/3" />
        <LoadingSkeleton className="w-1/4" />
      </div>
    </div>
  );
}

export function ResumeListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
