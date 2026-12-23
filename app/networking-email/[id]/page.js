"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NetworkingEmailForm from "@/components/networking-email/form";
import { getNetworkingEmailById, updateNetworkingEmail, deleteNetworkingEmail } from "@/actions/networking-email";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export default function NetworkingEmailPage({ params }) {
  const router = useRouter();
  const [networkingEmail, setNetworkingEmail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    async function loadNetworkingEmail() {
      try {
        const data = await getNetworkingEmailById(params.id);
        if (!data) {
          // Email not found or user doesn't have permission
          router.push("/dashboard/networking-email");
          return;
        }
        setNetworkingEmail(data);
      } catch (error) {
        console.error("Error loading networking email:", error);
        router.push("/dashboard/networking-email");
      } finally {
        setIsLoading(false);
      }
    }

    loadNetworkingEmail();
  }, [params.id, router]);

  const handleUpdateNetworkingEmail = async (data) => {
    try {
      await updateNetworkingEmail(params.id, data);
      router.push("/dashboard/networking-email");
    } catch (error) {
      console.error("Error updating networking email:", error);
      alert("The email could not be saved. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteNetworkingEmail(params.id);
      router.push("/dashboard/networking-email");
    } catch (error) {
      console.error("Error deleting networking email:", error);
      alert("The email could not be deleted. Please try again.");
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  if (isLoading || !networkingEmail) {
    return (
      <div className="container mx-auto py-10 flex justify-center items-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">{networkingEmail.title}</h1>
          <p className="text-muted-foreground">
            Email to {networkingEmail.recipientName}
          </p>
        </div>
        <Button
          variant="destructive"
          onClick={() => setShowDeleteDialog(true)}
          disabled={isDeleting}
          className="mt-4 md:mt-0"
        >
          {isDeleting ? "Deleting..." : "Delete Email"}
        </Button>
      </div>

      <NetworkingEmailForm 
        initialData={networkingEmail} 
        onSubmit={handleUpdateNetworkingEmail}
      />

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        title="Delete Networking Email"
        description="Are you sure you want to delete this networking email? This action cannot be undone."
        onConfirm={handleDelete}
      />
    </div>
  );
}
