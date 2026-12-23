"use client";

import { useEffect, useState } from "react";
import { getNetworkingEmails, deleteNetworkingEmail } from "@/actions/networking-email";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Mail, Plus, Copy, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function NetworkingEmailDashboardPage() {
  const [networkingEmails, setNetworkingEmails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [emailToDelete, setEmailToDelete] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadNetworkingEmails();
  }, []);

  async function loadNetworkingEmails() {
    try {
      setIsLoading(true);
      const data = await getNetworkingEmails();
      setNetworkingEmails(data);
    } catch (error) {
      console.error("Error loading networking emails:", error);
      toast({
        title: "Error",
        description: "Failed to load networking emails",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeleteClick = (email) => {
    setEmailToDelete(email);
    setShowDeleteDialog(true);
  };

  const handleDelete = async () => {
    if (!emailToDelete) return;
    
    try {
      setIsDeleting(true);
      await deleteNetworkingEmail(emailToDelete._id);
      setNetworkingEmails(prevEmails => 
        prevEmails.filter(email => email._id !== emailToDelete._id)
      );
      toast({
        title: "Success",
        description: "Networking email deleted successfully",
      });
    } catch (error) {
      console.error("Error deleting networking email:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete networking email",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
      setEmailToDelete(null);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Networking Emails</h1>
          <p className="text-muted-foreground">
            Manage your professional networking emails
          </p>
        </div>
        <Button 
          className="mt-4 md:mt-0" 
          asChild
        >
          <Link href="/networking-email/create">
            <Plus className="mr-2 h-4 w-4" />
            Create New Email
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      ) : networkingEmails.length === 0 ? (
        <Card className="w-full">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Mail className="h-16 w-16 text-muted-foreground mb-6" />
            <h3 className="text-xl font-semibold mb-2">No networking emails yet</h3>
            <p className="text-muted-foreground mb-4 text-center">
              Create professional networking emails for job inquiries, informational interviews, and more.
            </p>
            <Button asChild>
              <Link href="/networking-email/create">
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Email
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {networkingEmails.map((email) => (
            <Card key={email._id} className="overflow-hidden">
              <CardHeader className="bg-gray-50 dark:bg-gray-800 pb-3">
                <CardTitle className="flex items-center">
                  <Mail className="mr-2 text-primary h-5 w-5" />
                  <span className="truncate">{email.title}</span>
                </CardTitle>
                <CardDescription className="truncate">
                  To: {email.recipientName}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="mb-4">
                  <p className="text-sm font-semibold">Subject</p>
                  <p className="text-sm text-muted-foreground truncate">{email.subject}</p>
                </div>
                <div className="flex-1 mb-2">
                  <p className="text-sm font-semibold">Preview</p>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {email.generatedContent}
                  </p>
                </div>
                <div className="flex justify-between mt-4 pt-3 border-t">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/networking-email/${email._id}`}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Link>
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/networking-email/${email._id}`}>
                        <Copy className="h-4 w-4 mr-1" />
                        View
                      </Link>
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleDeleteClick(email)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        title="Delete Networking Email"
        description={`Are you sure you want to delete "${emailToDelete?.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}