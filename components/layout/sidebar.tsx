"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, Users, FlaskConical, Code2, UserCog, DollarSign, GraduationCap,
  ChevronLeft, ChevronRight, LogOut, Settings, Bell, Search, Zap
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard, divisions: ["System", "Executive", "Research", "Developers", "HR", "Finance", "Learning"] },
  { name: "Users", href: "/admin/users", icon: Users, divisions: ["System"] },
  { name: "Products", href: "/admin/products", icon: FlaskConical, divisions: ["System", "Executive", "Research", "Developers"] },
  { name: "Developers", href: "/developers", icon: Code2, divisions: ["Developers"] },
  { name: "HR Management", href: "/hr", icon: UserCog, divisions: ["HR"] },
  { name: "Finance", href: "/finance", icon: DollarSign, divisions: ["Finance"] },
  { name: "Learning", href: "/learning", icon: GraduationCap, divisions: ["Learning"] },
];

const allDashboardLinks = [
  { name: "Admin", href: "/admin", roles: ["System Administrator"], icon: LayoutDashboard },
  { name: "Executive", href: "/executive", roles: ["CEO", "CTO", "CPO", "COO"], icon: LayoutDashboard },
  { name: "Research", href: "/research", roles: ["Research Director", "Research Scientist"], icon: LayoutDashboard },
  { name: "Developers", href: "/developers", roles: ["PM", "Architect", "FE Engineer", "BE Engineer", "DB Engineer", "DevOps", "QA", "Writer"], icon: LayoutDashboard },
  { name: "HR", href: "/hr", roles: ["HR Manager", "HR Director"], icon: LayoutDashboard },
  { name: "Finance", href: "/finance", roles: ["Finance Manager", "Accountant", "CFO"], icon: LayoutDashboard },
  { name: "Learning", href: "/learning", roles: ["Learning Manager", "Academic Director", "LMS Admin"], icon: LayoutDashboard },
];

interface SidebarProps {
  userRole?: string;
  userName?: string;
  userEmail?: string;
}

export function Sidebar({ userRole = "System Administrator", userName = "Admin User", userEmail = "admin@innovasci.ai" }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Get available links based on role
  const availableLinks = allDashboardLinks.filter(link => 
    link.roles.includes(userRole) || userRole === "System Administrator"
  );

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-card border-r border-border z-50 transition-all duration-300 flex flex-col",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow shrink-0">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight">InnovaSci</span>
              <span className="text-xs text-muted-foreground -mt-1">Dashboard</span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {allDashboardLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
              pathname === link.href
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
              pathname === link.href ? "bg-primary/20" : "bg-secondary group-hover:bg-primary/10"
            )}>
              <link.icon className="w-5 h-5" />
            </div>
            {!isCollapsed && (
              <span className="font-medium">{link.name}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* User Section */}
      <div className="p-4 border-t border-border">
        <div className={cn("flex items-center gap-3", isCollapsed && "justify-center")}>
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-medium shrink-0">
            {userName.split(" ").map((n) => n[0]).join("")}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">{userRole}</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <div className="flex gap-2 mt-4">
            <Link href="/login" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}