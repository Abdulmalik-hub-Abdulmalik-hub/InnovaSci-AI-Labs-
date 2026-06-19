"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { canAccessDashboard, getDashboardRoute, type Role } from "@/lib/rbac";

// Demo user data - in production this would come from Supabase Auth
const demoUsers: Record<string, { name: string; role: Role; email: string }> = {
  "/admin": { name: "System Admin", role: "System Administrator", email: "admin@innovasci.ai" },
  "/executive": { name: "Sarah Chen", role: "CEO", email: "ceo@innovasci.ai" },
  "/research": { name: "Dr. Amanda Foster", role: "Research Director", email: "research_director@innovasci.ai" },
  "/developers": { name: "David Park", role: "PM", email: "pm@innovasci.ai" },
  "/hr": { name: "Rachel Green", role: "HR Manager", email: "hr_manager@innovasci.ai" },
  "/finance": { name: "Jennifer Martinez", role: "Finance Manager", email: "finance_manager@innovasci.ai" },
  "/learning": { name: "Brian Clark", role: "Learning Manager", email: "learning_manager@innovasci.ai" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check - in production this would check Supabase session
    const checkAuth = async () => {
      // Get current dashboard path
      const currentDashboard = "/" + pathname.split("/")[1];
      const user = demoUsers[currentDashboard];

      if (!user) {
        // Default to executive dashboard if no match
        router.push("/executive");
        return;
      }

      // Check if user has access to this dashboard
      if (!canAccessDashboard(user.role, currentDashboard.replace("/", "") as any)) {
        // Redirect to their authorized dashboard
        const authorizedRoute = getDashboardRoute(user.role);
        router.push(authorizedRoute);
        return;
      }

      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center animate-pulse">
            <div className="w-6 h-6 bg-white rounded" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const currentDashboard = "/" + pathname.split("/")[1];
  const currentUser = demoUsers[currentDashboard] || demoUsers["/executive"];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        userRole={currentUser.role}
        userName={currentUser.name}
        userEmail={currentUser.email}
      />
      <main className="ml-64 min-h-screen p-8">
        {children}
      </main>
    </div>
  );
}