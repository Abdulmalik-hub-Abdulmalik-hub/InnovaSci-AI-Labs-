import Link from "next/link";
import { ShieldX, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-error/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md w-full text-center">
        {/* Icon */}
        <div className="w-24 h-24 rounded-full bg-error/10 border border-error/20 flex items-center justify-center mx-auto mb-8">
          <ShieldX className="w-12 h-12 text-error" />
        </div>

        <h1 className="text-4xl font-bold mb-4">Access Denied</h1>
        <p className="text-lg text-muted-foreground mb-8">
          You don&apos;t have permission to access this page. This area is restricted to authorized personnel only.
        </p>

        <div className="space-y-4">
          <Link href="/login">
            <Button className="w-full">
              Sign In with Different Account
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Return to Homepage
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-8">
          If you believe this is an error, please contact your system administrator.
        </p>
      </div>
    </div>
  );
}