"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { createNetworkingEmail } from "@/actions/networking-email";
import { useUser } from "@clerk/nextjs";
import { useNetworkingEmail } from "@/context/networking-email";
import Preview from "./preview";

export default function NetworkingEmailForm({ initialData = {}, onSubmit }) {
  const router = useRouter();
  const { isSignedIn } = useUser();
  const { generateEmailWithAI, isGenerating } = useNetworkingEmail();
  const [isLoading, setIsLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [activeTab, setActiveTab] = useState("form");
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    senderName: initialData.senderName || "",
    recipientName: initialData.recipientName || "",
    recipientEmail: initialData.recipientEmail || "",
    recipientCompany: initialData.recipientCompany || "",
    recipientPosition: initialData.recipientPosition || "",
    purpose: initialData.purpose || "job_inquiry",
    additionalDetails: initialData.additionalDetails || "",
    subject: initialData.subject || "",
    generatedContent: initialData.generatedContent || "",
    _id: initialData._id || null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerateWithAI = async () => {
    try {
      setAiError("");

      // Validate required fields
      if (!formData.senderName) {
        throw new Error("Your name is required");
      }
      if (!formData.recipientName) {
        throw new Error("Recipient name is required");
      }
      if (!formData.purpose) {
        throw new Error("Purpose is required");
      }

      // Generate the email content with AI using context
      const result = await generateEmailWithAI({
        senderName: formData.senderName,
        recipientName: formData.recipientName,
        recipientEmail: formData.recipientEmail,
        recipientCompany: formData.recipientCompany,
        recipientPosition: formData.recipientPosition,
        purpose: formData.purpose,
        additionalDetails: formData.additionalDetails,
      });

      // Update form data with AI-generated content
      setFormData((prev) => ({
        ...prev,
        title: result.title,
        subject: result.subject,
        generatedContent: result.generatedContent,
      }));

      // Switch to the preview tab
      setActiveTab("preview");
    } catch (error) {
      console.error("Error generating with AI:", error);
      setAiError(error.message || "Failed to generate content. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSignedIn) {
      alert("Please sign in to save your email");
      return;
    }
    if (!formData.recipientEmail?.trim()) {
      alert("Add the recipient's email address first");
      setActiveTab("form");
      return;
    }
    try {
      setIsLoading(true);

      if (onSubmit) {
        // If there's a custom submit handler (for updates), use it
        await onSubmit(formData);
      } else {
        // Otherwise create a new networking email
        await createNetworkingEmail(formData);
        router.push("/dashboard/networking-email");
      }
    } catch (error) {
      console.error("Error saving networking email:", error);
      alert("The email could not be saved. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const purposeOptions = [
    { value: "job_inquiry", label: "Job Inquiry" },
    { value: "informational_interview", label: "Informational Interview Request" },
    { value: "follow_up", label: "Follow-up After Meeting" },
    { value: "introduction", label: "Professional Introduction" },
    { value: "reconnection", label: "Reconnection with Previous Contact" },
    { value: "referral", label: "Referral Request" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="container max-w-5xl mx-auto py-8 px-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2 mb-8">
          <TabsTrigger value="form">Information</TabsTrigger>
          <TabsTrigger value="preview" disabled={!formData.generatedContent}>
            Preview
          </TabsTrigger>
        </TabsList>
        <TabsContent value="form" className="space-y-6">
          <div className="bg-card rounded-lg border p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Create Networking Email</h2>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Title */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium">
                    Email Title (for your reference only)
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="E.g., Job Inquiry to Google Recruiter"
                    required
                  />
                </div>

                {/* Purpose Dropdown */}
                <div className="space-y-2">
                  <label htmlFor="purpose" className="text-sm font-medium">
                    Email Purpose
                  </label>
                  <select
                    id="purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    {purposeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sender/Recipient Information */}
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Your Information</h3>
                <div>
                  <label htmlFor="senderName" className="text-sm font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="senderName"
                    name="senderName"
                    value={formData.senderName}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <h3 className="text-lg font-medium">Recipient Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="recipientName" className="text-sm font-medium">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      id="recipientName"
                      name="recipientName"
                      value={formData.recipientName}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md"
                      placeholder="Recipient's full name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="recipientEmail" className="text-sm font-medium">
                      Recipient Email
                    </label>
                    <input
                      type="email"
                      id="recipientEmail"
                      name="recipientEmail"
                      value={formData.recipientEmail}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md"
                      placeholder="recipient@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="recipientCompany" className="text-sm font-medium">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="recipientCompany"
                      name="recipientCompany"
                      value={formData.recipientCompany}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="recipientPosition" className="text-sm font-medium">
                      Position (Optional)
                    </label>
                    <input
                      type="text"
                      id="recipientPosition"
                      name="recipientPosition"
                      value={formData.recipientPosition}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md"
                      placeholder="Recipient's job title"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div>
                <label htmlFor="additionalDetails" className="text-sm font-medium">
                  Additional Context (for AI generation)
                </label>
                <textarea
                  id="additionalDetails"
                  name="additionalDetails"
                  value={formData.additionalDetails}
                  onChange={handleChange}
                  rows="4"
                  className="w-full p-2 border rounded-md"
                  placeholder="Provide any additional context for the email (your background, specific goals, previous interactions, etc.)"
                ></textarea>
              </div>

              {/* Subject and Content */}
              {activeTab === "form" && !formData.generatedContent && (
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-md space-y-4">
                  {aiError && <p className="text-red-500 text-center">{aiError}</p>}
                  <Button
                    type="button"
                    onClick={handleGenerateWithAI}
                    disabled={isGenerating}
                    className="w-full md:w-auto"
                  >
                    {isGenerating ? "Generating..." : "Generate with AI"}
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Complete the form above and click to generate a professional networking email
                  </p>
                </div>
              )}

              {formData.generatedContent && activeTab === "form" && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="subject" className="text-sm font-medium">
                      Email Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="generatedContent" className="text-sm font-medium">
                      Email Content
                    </label>
                    <textarea
                      id="generatedContent"
                      name="generatedContent"
                      value={formData.generatedContent}
                      onChange={handleChange}
                      rows="10"
                      className="w-full p-2 border rounded-md"
                      required
                    ></textarea>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGenerateWithAI}
                      disabled={isGenerating}
                    >
                      {isGenerating ? "Regenerating..." : "Regenerate"}
                    </Button>
                    <Button type="button" onClick={() => setActiveTab("preview")}>
                      Preview
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          {formData.generatedContent && (
            <>
              <Preview
                title={formData.title}
                subject={formData.subject}
                senderName={formData.senderName}
                recipientName={formData.recipientName}
                recipientEmail={formData.recipientEmail}
                content={formData.generatedContent}
              />
              <div className="flex justify-between mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveTab("form")}
                >
                  Edit
                </Button>
                <Button onClick={handleSubmit} disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Email"}
                </Button>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
