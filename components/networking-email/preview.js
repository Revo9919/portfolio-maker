"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

export default function Preview({
  title,
  subject,
  senderName,
  recipientName,
  recipientEmail,
  content
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      const formattedEmail = `To: ${recipientEmail}
Subject: ${subject}

${content}`;

      await navigator.clipboard.writeText(formattedEmail);
      setCopied(true);
      toast({
        title: "Success",
        description: "Email copied to clipboard!",
        variant: "default",
      });
      
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 shadow-md">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">{title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">From:</p>
                <p className="font-medium">{senderName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">To:</p>
                <p className="font-medium">{recipientName} &lt;{recipientEmail}&gt;</p>
              </div>
            </div>
            
            <div className="pt-4">
              <p className="text-sm text-muted-foreground">Subject:</p>
              <p className="font-medium">{subject}</p>
            </div>
          </div>
          
          <hr className="border-border" />
          
          <div className="prose dark:prose-invert max-w-none">
            {content.split("\n").map((paragraph, index) => (
              <p key={index} className="mb-4 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Card>
      
      <div className="flex justify-end">
        <Button
          variant="outline"
          className="flex gap-2 items-center"
          onClick={copyToClipboard}
        >
          {copied ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM15 11h2a1 1 0 110 2h-2v-2z" />
              </svg>
              Copy to Clipboard
            </>
          )}
        </Button>
      </div>
    </div>
  );
}