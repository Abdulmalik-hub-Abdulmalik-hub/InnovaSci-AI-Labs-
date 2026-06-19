import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { canAccessDashboard, getPermissions, type Division } from "@/lib/rbac";

// GET - Fetch dashboard data for a specific role
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ role: string }> }
) {
  try {
    const { role } = await params;
    const division = role.charAt(0).toUpperCase() + role.slice(1) as Division;

    // Fetch dashboard-specific data based on division
    let data: any = {};

    switch (division) {
      case "System":
        // Admin dashboard data
        const { data: users } = await supabase.from("users").select("*");
        const { data: products } = await supabase.from("products").select("*");
        data = { users, products, stats: { totalUsers: users?.length || 0, totalProducts: products?.length || 0 } };
        break;

      case "Executive":
        // Executive dashboard data
        data = {
          stats: {
            revenue: 2400000,
            activeUsers: 50000,
            products: 5,
            npsScore: 72,
          },
        };
        break;

      case "Research":
        // Research dashboard data
        const { data: blogPosts } = await supabase.from("blog_posts").select("*");
        data = { blogPosts, stats: { activeExperiments: 24, papersPublished: 12 } };
        break;

      case "Developers":
        // Developers dashboard data
        data = { stats: { activeSprints: 2, openIssues: 23, deployments: 47 } };
        break;

      case "HR":
        // HR dashboard data
        const { data: allUsers } = await supabase.from("users").select("*");
        data = { users: allUsers, stats: { totalEmployees: allUsers?.length || 0 } };
        break;

      case "Finance":
        // Finance dashboard data
        data = { stats: { revenue: 2400000, operatingCosts: 890000, netProfit: 1500000 } };
        break;

      case "Learning":
        // Learning dashboard data
        data = { stats: { activeStudents: 4256, courses: 48, completions: 1892 } };
        break;

      default:
        data = { error: "Invalid dashboard role" };
        return NextResponse.json(data, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}