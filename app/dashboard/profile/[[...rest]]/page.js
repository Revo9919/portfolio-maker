import { UserProfile } from "@clerk/nextjs";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div className="container flex justify-center py-8">
      <UserProfile path="/dashboard/profile" routing="path" />
    </div>
  );
}
