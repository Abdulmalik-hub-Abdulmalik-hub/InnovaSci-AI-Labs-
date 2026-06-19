import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { getDashboardRoute, isValidRole, type Role } from "@/lib/rbac";

// Demo credentials for testing (in production, use Supabase Auth)
const DEMO_ACCOUNTS: Record<string, string> = {
  "admin@innovasci.ai": "Demo@2026",
  "ceo@innovasci.ai": "Demo@2026",
  "cto@innovasci.ai": "Demo@2026",
  "cpo@innovasci.ai": "Demo@2026",
  "coo@innovasci.ai": "Demo@2026",
  "research_director@innovasci.ai": "Demo@2026",
  "research_scientist@innovasci.ai": "Demo@2026",
  "pm@innovasci.ai": "Demo@2026",
  "architect@innovasci.ai": "Demo@2026",
  "fe_engineer@innovasci.ai": "Demo@2026",
  "be_engineer@innovasci.ai": "Demo@2026",
  "db_engineer@innovasci.ai": "Demo@2026",
  "devops@innovasci.ai": "Demo@2026",
  "qa@innovasci.ai": "Demo@2026",
  "writer@innovasci.ai": "Demo@2026",
  "hr_manager@innovasci.ai": "Demo@2026",
  "hr_director@innovasci.ai": "Demo@2026",
  "finance_manager@innovasci.ai": "Demo@2026",
  "accountant@innovasci.ai": "Demo@2026",
  "cfo@innovasci.ai": "Demo@2026",
  "learning_manager@innovasci.ai": "Demo@2026",
  "academic_director@innovasci.ai": "Demo@2026",
  "lms_admin@innovasci.ai": "Demo@2026",
};

// POST - Sign in
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Check demo credentials first
    if (DEMO_ACCOUNTS[email] === password) {
      // Fetch user from database
      const { data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

      if (error || !user) {
        // Return basic user info from demo accounts
        const roleFromEmail = getRoleFromEmail(email);
        return NextResponse.json({
          user: {
            email,
            role: roleFromEmail,
            dashboard_access: getDashboardRoute(roleFromEmail),
          },
          session: { token: "demo-token-" + email },
        });
      }

      return NextResponse.json({
        user,
        session: { token: "demo-token-" + email },
      });
    }

    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    );
  }
}

// GET - Get current session
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "No session found" },
        { status: 401 }
      );
    }

    // In production, validate the session token
    // For demo, return mock session
    return NextResponse.json({
      user: {
        email: "admin@innovasci.ai",
        role: "System Administrator",
        dashboard_access: "/admin",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to get session" },
      { status: 500 }
    );
  }
}

// Helper function to get role from email
function getRoleFromEmail(email: string): Role {
  const roleMap: Record<string, Role> = {
    "admin@innovasci.ai": "System Administrator",
    "ceo@innovasci.ai": "CEO",
    "cto@innovasci.ai": "CTO",
    "cpo@innovasci.ai": "CPO",
    "coo@innovasci.ai": "COO",
    "research_director@innovasci.ai": "Research Director",
    "research_scientist@innovasci.ai": "Research Scientist",
    "pm@innovasci.ai": "PM",
    "architect@innovasci.ai": "Architect",
    "fe_engineer@innovasci.ai": "FE Engineer",
    "be_engineer@innovasci.ai": "BE Engineer",
    "db_engineer@innovasci.ai": "DB Engineer",
    "devops@innovasci.ai": "DevOps",
    "qa@innovasci.ai": "QA",
    "writer@innovasci.ai": "Writer",
    "hr_manager@innovasci.ai": "HR Manager",
    "hr_director@innovasci.ai": "HR Director",
    "finance_manager@innovasci.ai": "Finance Manager",
    "accountant@innovasci.ai": "Accountant",
    "cfo@innovasci.ai": "CFO",
    "learning_manager@innovasci.ai": "Learning Manager",
    "academic_director@innovasci.ai": "Academic Director",
    "lms_admin@innovasci.ai": "LMS Admin",
  };

  return roleMap[email] || "CEO";
}