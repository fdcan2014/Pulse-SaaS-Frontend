import { AppLayout } from "@/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import { Link } from "wouter";

export default function UnauthorizedPage() {
  return (
    <AppLayout>
      <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-4">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground max-w-md">
          You do not have the required permissions to access this module. 
          Please contact your administrator or upgrade your plan.
        </p>
        <div className="flex gap-4">
          <Link href="/">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
          <Button>Upgrade Plan</Button>
        </div>
      </div>
    </AppLayout>
  );
}
