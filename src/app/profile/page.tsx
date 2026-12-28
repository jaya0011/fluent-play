import { Profile } from "@/components/Profile";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">👤 Profile</h1>
      <Profile />
    </div>
  );
}
