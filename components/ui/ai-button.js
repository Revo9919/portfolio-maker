"use client";

import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { Loader2, Sparkles } from "lucide-react";

export function AiButton({ loading, children, ...props }) {
  const { isSignedIn } = useUser();

  return (
    <Button type="button" variant="outline" size="sm" className="mt-3 w-full" disabled={loading || !isSignedIn} {...props}>
      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      {!isSignedIn ? "Sign in to write with AI" : loading ? "Writing..." : children}
    </Button>
  );
}
