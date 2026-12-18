import AdminDashboard from "@/components/admin-dashboard";
import ModeratorQueue from "@/components/moderator-queue";
export default function AdminPage() {
  return (
    <div>
      <AdminDashboard />
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <ModeratorQueue />
      </div>
    </div>
  );
}
