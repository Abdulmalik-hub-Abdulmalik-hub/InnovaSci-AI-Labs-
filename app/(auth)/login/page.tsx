"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// 30 Demo Credentials organized by division
const DEMO_CREDENTIALS = [
  // Division 1: Executive Leadership
  {
    division: "Executive Leadership",
    role: "System Administrator",
    email: "admin@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/admin",
    color: "default",
  },
  {
    division: "Executive Leadership",
    role: "CEO",
    email: "ceo@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/executive",
    color: "default",
  },
  {
    division: "Executive Leadership",
    role: "CTO",
    email: "cto@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/executive",
    color: "default",
  },
  {
    division: "Executive Leadership",
    role: "CPO",
    email: "cpo@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/executive",
    color: "default",
  },
  {
    division: "Executive Leadership",
    role: "COO",
    email: "coo@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/executive",
    color: "default",
  },
  // Division 2: Research
  {
    division: "Research",
    role: "AI Research Director",
    email: "airesearchdir@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  {
    division: "Research",
    role: "Scientific Research Director",
    email: "sciresearchdir@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  {
    division: "Research",
    role: "Educational Research Director",
    email: "edresearchdir@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  {
    division: "Research",
    role: "AI Research Scientist",
    email: "airesearchsci@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  {
    division: "Research",
    role: "Scientific Research Scientist",
    email: "sciresearchsci@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  {
    division: "Research",
    role: "Educational Research Scientist",
    email: "edresearchsci@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/research",
    color: "secondary",
  },
  // Division 3: Developers
  {
    division: "Developers",
    role: "Project Manager",
    email: "pm@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "Software Architect",
    email: "architect@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "Frontend Engineer",
    email: "frontend@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "Backend Engineer",
    email: "backend@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "Database Engineer",
    email: "database@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "DevOps Engineer",
    email: "devops@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "QA Engineer",
    email: "qa@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  {
    division: "Developers",
    role: "Technical Writer",
    email: "writer@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/developers",
    color: "outline",
  },
  // Division 4: HR
  {
    division: "HR",
    role: "HR Manager",
    email: "hr.manager@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/hr",
    color: "success",
  },
  {
    division: "HR",
    role: "HR Director",
    email: "hr.director@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/hr",
    color: "success",
  },
  // Division 5: Finance
  {
    division: "Finance",
    role: "Finance Manager",
    email: "finance.manager@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/finance",
    color: "warning",
  },
  {
    division: "Finance",
    role: "Accountant",
    email: "accountant@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/finance",
    color: "warning",
  },
  {
    division: "Finance",
    role: "CFO",
    email: "cfo@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/finance",
    color: "warning",
  },
  // Division 6: Learning
  {
    division: "Learning",
    role: "Learning Manager",
    email: "learning.manager@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/learning",
    color: "error",
  },
  {
    division: "Learning",
    role: "Academic Director",
    email: "academic.director@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/learning",
    color: "error",
  },
  {
    division: "Learning",
    role: "LMS Administrator",
    email: "lms.admin@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/learning",
    color: "error",
  },
  {
    division: "Learning",
    role: "Instructional Designer",
    email: "instructional.designer@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/learning",
    color: "error",
  },
  // Division 7: Users
  {
    division: "Users",
    role: "Platform User",
    email: "user@innovasci.ai",
    password: "Demo@2026",
    dashboard: "/users",
    color: "secondary",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [expandedDivision, setExpandedDivision] = useState<string | null>(
    "Executive Leadership"
  );
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate authentication delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Find matching credential
    const credential = DEMO_CREDENTIALS.find(
      (cred) =>
        cred.email === formData.email && cred.password === formData.password
    );

    if (credential) {
      router.push(credential.dashboard);
    } else {
      setError(
        "Invalid email or password. Use demo credentials from the panel below."
      );
    }

    setIsLoading(false);
  };

  const handleCredentialClick = (email: string) => {
    setFormData({
      email,
      password: "Demo@2026",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Group credentials by division
  const groupedByDivision = DEMO_CREDENTIALS.reduce(
    (acc, cred) => {
      if (!acc[cred.division]) {
        acc[cred.division] = [];
      }
      acc[cred.division].push(cred);
      return acc;
    },
    {} as Record<string, typeof DEMO_CREDENTIALS>
  );

  const divisions = Object.keys(groupedByDivision);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-light">
      {/* Subtle background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Header Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center shadow-lg">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-2xl font-bold tracking-tight">InnovaSci</span>
              <span className="text-sm text-muted-foreground -mt-1">AI Labs</span>
            </div>
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Welcome</h1>
          <p className="text-muted-foreground mt-2">
            Sign in to access the InnovaSci AI Labs platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Login Form */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-1">Sign In</h2>
                  <p className="text-sm text-muted-foreground">
                    Use demo credentials from the right panel
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@innovasci.ai"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-2"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full mt-6"
                    disabled={isLoading}
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground text-center mt-6 pt-6 border-t border-border">
                  <Link href="/" className="text-primary hover:underline">
                    Return to Homepage
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Demo Credentials Panel */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center text-lg">
                      ⚠️
                    </div>
                    <h2 className="text-xl font-semibold">Demo Credentials</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Click any credential to auto-fill the login form. Password
                    for all: <code className="bg-secondary px-2 py-0.5 rounded">Demo@2026</code>
                  </p>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {divisions.map((division) => (
                    <div key={division} className="border border-border rounded-xl overflow-hidden">
                      {/* Division Header */}
                      <button
                        onClick={() =>
                          setExpandedDivision(
                            expandedDivision === division ? null : division
                          )
                        }
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-secondary transition-colors"
                      >
                        <span className="font-medium text-sm">{division}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-secondary px-2 py-1 rounded">
                            {groupedByDivision[division].length} roles
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expandedDivision === division
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </div>
                      </button>

                      {/* Division Credentials */}
                      {expandedDivision === division && (
                        <div className="border-t border-border bg-secondary/30 p-3 space-y-2">
                          {groupedByDivision[division].map((cred, idx) => (
                            <button
                              key={idx}
                              onClick={() =>
                                handleCredentialClick(cred.email)
                              }
                              className="w-full text-left p-3 rounded-lg border border-border hover:border-primary hover:bg-white transition-all cursor-pointer text-sm"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-medium">
                                  {cred.role}
                                </span>
                                <Badge variant={cred.color as any}>
                                  {cred.dashboard.replace("/", "")}
                                </Badge>
                              </div>
                              <code className="text-xs text-muted-foreground break-all">
                                {cred.email}
                              </code>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground">
                  <p className="mb-2 font-medium">Password for all accounts:</p>
                  <code className="block w-full p-3 bg-secondary rounded-lg text-center font-mono">
                    Demo@2026
                  </code>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
