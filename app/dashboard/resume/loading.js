import { ResumeListSkeleton } from "@/components/ui/loading-skeleton";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-48 bg-muted/70 rounded-md animate-pulse" />
        <div className="h-5 w-96 bg-muted/60 rounded-md animate-pulse" />
      </div>
      
      <ResumeListSkeleton />
    </div>
  );
}