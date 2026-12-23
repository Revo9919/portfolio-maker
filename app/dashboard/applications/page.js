"use client";
import { useState, useEffect } from "react";
import { getUserApplicationsFromDb } from "@/actions/job-application";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getUserApplicationsFromDb();
        setApplications(data);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const filterApplications = (status) => {
    if (status === "all") {
      return applications;
    }
    return applications.filter(app => app.status === status);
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
        <h1 className="text-2xl font-bold mb-6">Job Applications</h1>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Job Applications</h1>
        <Button asChild>
          <Link href="/dashboard/applications/create">
            Add New Application
          </Link>
        </Button>
      </div>

      {applications.length === 0 ? (
        <div className="bg-card border rounded-lg shadow p-6 text-center">
          <h2 className="text-xl font-semibold mb-4">No applications yet</h2>
          <p className="text-muted-foreground mb-4">
            Start tracking your job search by adding your first job application.
          </p>
          <Button asChild>
            <Link href="/dashboard/applications/create">
              Add Your First Application
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <Tabs defaultValue="all" className="w-full mb-6" onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-5 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="Applied">Applied</TabsTrigger>
              <TabsTrigger value="Interviewing">Interviewing</TabsTrigger>
              <TabsTrigger value="Offered">Offered</TabsTrigger>
              <TabsTrigger value="Rejected">Rejected</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <ApplicationsList applications={filterApplications("all")} getStatusColor={getStatusColor} />
            </TabsContent>
            <TabsContent value="Applied" className="mt-0">
              <ApplicationsList applications={filterApplications("Applied")} getStatusColor={getStatusColor} />
            </TabsContent>
            <TabsContent value="Interviewing" className="mt-0">
              <ApplicationsList applications={filterApplications("Interviewing")} getStatusColor={getStatusColor} />
            </TabsContent>
            <TabsContent value="Offered" className="mt-0">
              <ApplicationsList applications={filterApplications("Offered")} getStatusColor={getStatusColor} />
            </TabsContent>
            <TabsContent value="Rejected" className="mt-0">
              <ApplicationsList applications={filterApplications("Rejected")} getStatusColor={getStatusColor} />
            </TabsContent>
          </Tabs>

          {/* Application metrics */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            {["Applied", "Interviewing", "Offered", "Rejected", "Withdrawn"].map((status) => (
              <div key={status} className="bg-card border rounded-lg shadow p-4 text-center">
                <h3 className="font-semibold text-muted-foreground">{status}</h3>
                <p className="text-2xl font-bold">
                  {applications.filter(app => app.status === status).length}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ApplicationsList({ applications, getStatusColor }) {
  return (
    <div className="space-y-4">
      {applications.map((application) => (
        <Link
          href={`/dashboard/applications/${application._id}`}
          key={application._id}
          className="block"
        >
          <div className="bg-card border rounded-lg shadow hover:shadow-md transition-shadow p-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold">{application.jobTitle}</h2>
                <p className="text-muted-foreground">{application.company}</p>
                <p className="text-muted-foreground text-sm">{application.location}</p>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Applied: {application.applicationDate}</p>
                {application.interviews.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {application.interviews.length} interview{application.interviews.length > 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </div>
            
            {application.notes && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-sm text-muted-foreground line-clamp-2">{application.notes}</p>
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}