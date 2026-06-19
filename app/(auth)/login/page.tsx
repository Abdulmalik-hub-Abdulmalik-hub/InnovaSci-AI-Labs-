"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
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

    // Demo credential validation
    const validEmails = [
      "admin@innovasci.ai",
      "ceo@innovasci.ai",
      "cto@innovasci.ai",
      "cpo@innovasci.ai",
      "coo@innovasci.ai",
      "research_director@innovasci.ai",
      "research_scientist@innovasci.ai",
      "pm@innovasci.ai",
      "architect@innovasci.ai",
      "fe_engineer@innovasci.ai",
      "be_engineer@innovasci.ai",
      "db_engineer@innovasci.ai",
      "devops@innovasci.ai",
      "qa@innovasci.ai",
      "writer@innovasci.ai",
      "hr_manager@innovasci.ai",
      "hr_director@innovasci.ai",
      "finance_manager@innovasci.ai",
      "accountant@innovasci.ai",
      "cfo@innovasci.ai",
      "learning_manager@innovasci.ai",
      "academic_director@innovasci.ai",
      "lms_admin@innovasci.ai",
    ];

    if (validEmails.includes(formData.email) && formData.password === "Demo@2026") {
      // Determine dashboard based on email
      let dashboard = "/executive";
      if (formData.email === "admin@innovasci.ai") dashboard = "/admin";
      else if (formData.email.includes("research")) dashboard = "/research";
      else if (formData.email.includes("pm") || formData.email.includes("architect") || 
               formData.email.includes("engineer") || formData.email.includes("devops") || 
               formData.email.includes("qa") || formData.email.includes("writer")) dashboard = "/developers";
      else if (formData.email.includes("hr")) dashboard = "/hr";
      else if (formData.email.includes("finance") || formData.email.includes("accountant") || 
               formData.email.includes("cfo")) dashboard = "/finance";
      else if (formData.email.includes("learning") || formData.email.includes("academic") || 
               formData.email.includes("lms")) dashboard = "/learning";

      router.push(dashboard);
    } else {
      setError("Invalid email or password. Please try again.");
    }

    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-glow">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">InnovaSci</span>
            <span className="text-xs text-muted-foreground -mt-1">AI Labs</span>
          </div>
        </Link>

        <Card className="bg-card border-border">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Sign in to access your dashboard</p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-error/10 border border-error/20 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-error shrink-0" />
                <p className="text-sm text-error">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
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
                <label htmlFor="password" className="block text-sm font-medium mb-2">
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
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

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center mb-4">
                Demo Credentials Available:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <code className="p-2 rounded bg-secondary text-muted-foreground">admin@innovasci.ai</code>
                <code className="p-2 rounded bg-secondary text-muted-foreground">ceo@innovasci.ai</code>
                <code className="p-2 rounded bg-secondary text-muted-foreground">research@innovasci.ai</code>
                <code className="p-2 rounded bg-secondary text-muted-foreground">dev@innovasci.ai</code>
              </div>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Password for all: <code className="bg-secondary px-2 py-0.5 rounded">Demo@2026</code>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link href="/" className="text-primary hover:underline">
            Return to Homepage
          </Link>
        </p>
      </div>
    </div>
  );
}