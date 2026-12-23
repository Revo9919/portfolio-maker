import NetworkingEmailForm from "@/components/networking-email/form";

export const metadata = {
  title: "Create Networking Email | Portfolio Maker",
  description: "Create professional networking emails for job inquiries, informational interviews, and more",
};

export default function CreateNetworkingEmailPage() {
  return (
    <div className="container max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Create Networking Email</h1>
      <NetworkingEmailForm />
    </div>
  );
}