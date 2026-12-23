"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getApplicationById, updateJobApplication } from "@/actions/job-application";
import { getUserResumesFromDb } from "@/actions/resume";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function EditApplicationPage({ params }) {
  const { id } = params;
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [formData, setFormData] = useState({
    _id: "",
    jobTitle: "",
    company: "",
    location: "",
    jobDescription: "",
    jobUrl: "",
    salary: "",
    applicationDate: "",
    status: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    resumeUsed: "",
    notes: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [applicationData, resumesData] = await Promise.all([
          getApplicationById(id),
          getUserResumesFromDb()
        ]);
        
        setFormData(applicationData);
        setResumes(resumesData);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast({
          title: "Error",
          description: "Failed to load application details. You may not have permission to edit this application.",
          variant: "destructive",
        });
        router.push("/dashboard/applications");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, router, toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateJobApplication(id, formData);
      toast({
        title: "Saved",
        description: "Your job application has been updated.",
      });
      router.push(`/dashboard/applications/${id}`);
    } catch (error) {
      console.error("Error updating application:", error);
      toast({
        title: "Error",
        description: "Failed to update your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Edit Job Application</h1>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Edit Job Application</h1>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Job Title*
                <Input
                  name="jobTitle"
                  value={formData.jobTitle || ""}
                  onChange={handleChange}
                  placeholder="Software Developer"
                  required
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Company*
                <Input
                  name="company"
                  value={formData.company || ""}
                  onChange={handleChange}
                  placeholder="Acme Inc."
                  required
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Location
                <Input
                  name="location"
                  value={formData.location || ""}
                  onChange={handleChange}
                  placeholder="San Francisco, CA or Remote"
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Job URL
                <Input
                  name="jobUrl"
                  value={formData.jobUrl || ""}
                  onChange={handleChange}
                  placeholder="https://example.com/job"
                  type="url"
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Salary Range
                <Input
                  name="salary"
                  value={formData.salary || ""}
                  onChange={handleChange}
                  placeholder="$80,000 - $100,000"
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Application Date
                <Input
                  name="applicationDate"
                  value={formData.applicationDate || ""}
                  onChange={handleChange}
                  type="date"
                  required
                  className="mt-1"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Status
                <select
                  name="status"
                  value={formData.status || "Applied"}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offered">Offered</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Resume Used
                <select
                  name="resumeUsed"
                  value={formData.resumeUsed || ""}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="">None</option>
                  {resumes.map((resume) => (
                    <option key={resume._id} value={resume._id}>
                      {resume.title || resume.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Contact Name
                  <Input
                    name="contactName"
                    value={formData.contactName || ""}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="mt-1"
                  />
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Contact Email
                  <Input
                    name="contactEmail"
                    value={formData.contactEmail || ""}
                    onChange={handleChange}
                    type="email"
                    placeholder="jane@example.com"
                    className="mt-1"
                  />
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Contact Phone
                  <Input
                    name="contactPhone"
                    value={formData.contactPhone || ""}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="mt-1"
                  />
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Job Description
              <Textarea
                name="jobDescription"
                value={formData.jobDescription || ""}
                onChange={handleChange}
                placeholder="Copy and paste the job description here..."
                rows={5}
                className="mt-1"
              />
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Notes
              <Textarea
                name="notes"
                value={formData.notes || ""}
                onChange={handleChange}
                placeholder="Any additional notes about the application..."
                rows={3}
                className="mt-1"
              />
            </label>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(`/dashboard/applications/${id}`)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
