"use client";
import { localDay } from "@/lib/utils";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  getApplicationById, 
  updateApplicationStatus, 
  addInterviewToApplication, 
  addFollowUpToApplication,
  deleteJobApplication 
} from "@/actions/job-application";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useConfirmDialog } from "@/components/ui/confirm-dialog";
import { Trash } from "lucide-react";

export default function ApplicationDetailPage({ params }) {
  const { id } = params;
  const router = useRouter();
  const { toast } = useToast();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");
  const { openConfirmDialog, ConfirmDialog } = useConfirmDialog();
  
  const [newInterview, setNewInterview] = useState({
    date: "",
    time: "",
    type: "Video",
    notes: "",
  });

  const [newFollowUp, setNewFollowUp] = useState({
    date: localDay(),
    method: "Email",
    notes: "",
    response: "",
  });
  
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const data = await getApplicationById(id);
        setApplication(data);
      } catch (error) {
        console.error("Error fetching application:", error);
        toast({
          title: "Error",
          description: "Failed to load application details. You may not have permission to view this application.",
          variant: "destructive",
        });
        router.push("/dashboard/applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id, router, toast]);

  const handleStatusChange = async (newStatus) => {
    try {
      const updatedApplication = await updateApplicationStatus(id, newStatus);
      setApplication(updatedApplication);
      toast({
        title: "Status Updated",
        description: `Application status changed to ${newStatus}`,
      });
    } catch (error) {
      console.error("Error updating status:", error);
      toast({
        title: "Error",
        description: "Failed to update application status",
        variant: "destructive",
      });
    }
  };

  const handleInterviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedApplication = await addInterviewToApplication(id, newInterview);
      setApplication(updatedApplication);
      setNewInterview({
        date: "",
        time: "",
        type: "Video",
        notes: "",
      });
      toast({
        title: "Interview Added",
        description: "New interview has been scheduled",
      });
    } catch (error) {
      console.error("Error adding interview:", error);
      toast({
        title: "Error",
        description: "Failed to add interview",
        variant: "destructive",
      });
    }
  };

  const handleFollowUpSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedApplication = await addFollowUpToApplication(id, newFollowUp);
      setApplication(updatedApplication);
      setNewFollowUp({
        date: localDay(),
        method: "Email",
        notes: "",
        response: "",
      });
      toast({
        title: "Follow-up Added",
        description: "New follow-up has been recorded",
      });
    } catch (error) {
      console.error("Error adding follow-up:", error);
      toast({
        title: "Error",
        description: "Failed to add follow-up",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    const confirmed = await openConfirmDialog({
      title: "Delete Application",
      description: "Are you sure you want to delete this job application? This action cannot be undone.",
      confirmText: "Delete Application",
      cancelText: "Cancel", 
      icon: <Trash className="h-6 w-6 text-destructive mr-2" />,
    });
    
    if (confirmed) {
      try {
        await deleteJobApplication(id);
        toast({
          title: "Application Deleted",
          description: "The job application has been deleted",
        });
        router.push("/dashboard/applications");
      } catch (error) {
        console.error("Error deleting application:", error);
        toast({
          title: "Error",
          description: "Failed to delete application",
          variant: "destructive",
        });
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      "Applied": "bg-blue-100 text-blue-800",
      "Interviewing": "bg-purple-100 text-purple-800",
      "Offered": "bg-green-100 text-green-800",
      "Rejected": "bg-red-100 text-red-800",
      "Withdrawn": "bg-gray-100 text-gray-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Application Details</h1>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Application Not Found</h1>
        <Button asChild>
          <Link href="/dashboard/applications">Back to Applications</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <ConfirmDialog />
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            {application.jobTitle} at {application.company}
          </h1>
          
          <div className="flex space-x-3">
            <Button asChild variant="outline">
              <Link href={`/dashboard/applications/edit/${application._id}`}>
                Edit Application
              </Link>
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(application.status)}`}>
            {application.status}
          </span>
          <span className="text-sm text-gray-500 py-1">
            Applied on: {new Date(application.applicationDate).toLocaleDateString()}
          </span>
        </div>

        <Card className="mb-6">
          <div className="p-4 border-b">
            <h2 className="font-semibold">Change Status</h2>
          </div>
          <div className="p-4 flex flex-wrap gap-2">
            {["Applied", "Interviewing", "Offered", "Rejected", "Withdrawn"].map((status) => (
              <Button
                key={status}
                variant={application.status === status ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </Card>

        <Tabs defaultValue="details" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="description">Job Description</TabsTrigger>
            <TabsTrigger value="interviews">Interviews ({application.interviews?.length || 0})</TabsTrigger>
            <TabsTrigger value="followUps">Follow-ups ({application.followUps?.length || 0})</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="mt-0">
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Job Details</h3>
                  <p><span className="font-medium">Location:</span> {application.location || "Not specified"}</p>
                  <p><span className="font-medium">Salary:</span> {application.salary || "Not specified"}</p>
                  <p><span className="font-medium">Job URL:</span> {
                    application.jobUrl ? (
                      <a 
                        href={application.jobUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 hover:underline"
                      >
                        View Job Posting
                      </a>
                    ) : "Not specified"
                  }</p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Contact Information</h3>
                  <p><span className="font-medium">Contact:</span> {application.contactName || "Not specified"}</p>
                  <p><span className="font-medium">Email:</span> {
                    application.contactEmail ? (
                      <a href={`mailto:${application.contactEmail}`} className="text-blue-600 hover:underline">
                        {application.contactEmail}
                      </a>
                    ) : "Not specified"
                  }</p>
                  <p><span className="font-medium">Phone:</span> {
                    application.contactPhone ? (
                      <a href={`tel:${application.contactPhone}`} className="text-blue-600 hover:underline">
                        {application.contactPhone}
                      </a>
                    ) : "Not specified"
                  }</p>
                </div>
              </div>

              {application.notes && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold mb-2">Notes</h3>
                  <p className="whitespace-pre-wrap">{application.notes}</p>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="description" className="mt-0">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Job Description</h3>
              {application.jobDescription ? (
                <div className="prose max-w-none whitespace-pre-wrap">
                  {application.jobDescription}
                </div>
              ) : (
                <p className="text-gray-500 italic">No job description provided</p>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="interviews" className="mt-0">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Scheduled Interviews</h3>
              
              {application.interviews && application.interviews.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {application.interviews.map((interview, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{interview.type} Interview</h4>
                          <p className="text-gray-600">
                            {new Date(interview.date).toLocaleDateString()} at {interview.time}
                          </p>
                        </div>
                        <div>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${interview.completed ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                            {interview.completed ? "Completed" : "Upcoming"}
                          </span>
                        </div>
                      </div>
                      {interview.notes && (
                        <div className="mt-2 pt-2 border-t">
                          <p className="text-sm whitespace-pre-wrap">{interview.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic mb-6">No interviews scheduled yet</p>
              )}

              <div className="border-t pt-6">
                <h4 className="font-medium mb-4">Schedule New Interview</h4>
                <form onSubmit={handleInterviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Date
                        <Input
                          type="date"
                          value={newInterview.date}
                          onChange={(e) => setNewInterview({ ...newInterview, date: e.target.value })}
                          required
                          className="mt-1"
                        />
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Time
                        <Input
                          type="time"
                          value={newInterview.time}
                          onChange={(e) => setNewInterview({ ...newInterview, time: e.target.value })}
                          required
                          className="mt-1"
                        />
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Type
                        <select
                          value={newInterview.type}
                          onChange={(e) => setNewInterview({ ...newInterview, type: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                        >
                          <option value="Phone">Phone</option>
                          <option value="Video">Video</option>
                          <option value="In-person">In-person</option>
                          <option value="Technical">Technical</option>
                          <option value="Behavioral">Behavioral</option>
                        </select>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Notes
                      <Textarea
                        value={newInterview.notes}
                        onChange={(e) => setNewInterview({ ...newInterview, notes: e.target.value })}
                        placeholder="Add any preparation notes or interview details..."
                        className="mt-1"
                        rows={3}
                      />
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit">
                      Schedule Interview
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="followUps" className="mt-0">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Follow-ups</h3>
              
              {application.followUps && application.followUps.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {application.followUps.map((followUp, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{followUp.method} Follow-up</h4>
                          <p className="text-gray-600">
                            {new Date(followUp.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      {followUp.notes && (
                        <div className="mt-2">
                          <p className="text-sm">
                            <span className="font-medium">Message:</span> {followUp.notes}
                          </p>
                        </div>
                      )}
                      {followUp.response && (
                        <div className="mt-2 pt-2 border-t border-dashed">
                          <p className="text-sm">
                            <span className="font-medium">Response:</span> {followUp.response}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic mb-6">No follow-ups recorded yet</p>
              )}

              <div className="border-t pt-6">
                <h4 className="font-medium mb-4">Record New Follow-up</h4>
                <form onSubmit={handleFollowUpSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Date
                        <Input
                          type="date"
                          value={newFollowUp.date}
                          onChange={(e) => setNewFollowUp({ ...newFollowUp, date: e.target.value })}
                          required
                          className="mt-1"
                        />
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Method
                        <select
                          value={newFollowUp.method}
                          onChange={(e) => setNewFollowUp({ ...newFollowUp, method: e.target.value })}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                        >
                          <option value="Email">Email</option>
                          <option value="Phone">Phone</option>
                          <option value="LinkedIn">LinkedIn</option>
                          <option value="In-person">In-person</option>
                        </select>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message/Notes
                      <Textarea
                        value={newFollowUp.notes}
                        onChange={(e) => setNewFollowUp({ ...newFollowUp, notes: e.target.value })}
                        placeholder="What did you say in your follow-up..."
                        className="mt-1"
                        rows={2}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Response (if any)
                      <Textarea
                        value={newFollowUp.response}
                        onChange={(e) => setNewFollowUp({ ...newFollowUp, response: e.target.value })}
                        placeholder="What was their response..."
                        className="mt-1"
                        rows={2}
                      />
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit">
                      Add Follow-up
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}