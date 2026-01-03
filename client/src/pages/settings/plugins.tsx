import { AppLayout } from "@/layouts/AppLayout";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { Box, Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AVAILABLE_PLUGINS = [
  {
    id: "analytics",
    name: "Advanced Analytics",
    description: "Deep dive into your sales data with predictive modeling and custom reports.",
    version: "2.1.0",
    price: "Included",
    type: "core"
  },
  {
    id: "inventory",
    name: "Inventory Management",
    description: "Real-time stock tracking across multiple locations with low-stock alerts.",
    version: "1.5.0",
    price: "Included",
    type: "core"
  },
  {
    id: "crm",
    name: "Customer CRM",
    description: "Manage customer relationships, loyalty programs, and targeted marketing.",
    version: "3.0.0",
    price: "$49/mo",
    type: "premium"
  },
  {
    id: "payroll",
    name: "Payroll & HR",
    description: "Automate payroll processing and manage employee schedules.",
    version: "1.0.0-beta",
    price: "$99/mo",
    type: "premium"
  }
];

export default function PluginsPage() {
  const { getFeatureStatus } = useAppStore();
  const { toast } = useToast();

  const handleInstall = (pluginName: string) => {
    toast({
      title: "Installation Started",
      description: `Installing ${pluginName}... This is a mock action.`,
    });
  };

  const handleUpgrade = (pluginName: string) => {
    toast({
      title: "Upgrade Required",
      description: `Please contact sales to unlock ${pluginName}.`,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Plugin Store</h1>
          <p className="text-muted-foreground">
            Extend your platform with additional modules and integrations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AVAILABLE_PLUGINS.map((plugin) => {
            const status = getFeatureStatus(plugin.id);
            const isLocked = status === 'locked';
            const isActive = status === 'active';

            return (
              <Card key={plugin.id} className={isLocked ? "opacity-75 bg-muted/50 border-dashed" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Box className="h-6 w-6" />
                    </div>
                    {isLocked ? (
                      <Badge variant="outline" className="bg-background">
                        <Lock className="mr-1 h-3 w-3" />
                        Locked
                      </Badge>
                    ) : isActive ? (
                      <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Installed
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Available</Badge>
                    )}
                  </div>
                  <CardTitle className="mt-4">{plugin.name}</CardTitle>
                  <CardDescription className="h-10 line-clamp-2">
                    {plugin.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <span>v{plugin.version}</span>
                    <span>•</span>
                    <span>{plugin.price}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  {isLocked ? (
                    <Button className="w-full" variant="outline" onClick={() => handleUpgrade(plugin.name)}>
                      Unlock Feature
                    </Button>
                  ) : isActive ? (
                    <Button className="w-full" variant="secondary" disabled>
                      Installed
                    </Button>
                  ) : (
                    <Button className="w-full" onClick={() => handleInstall(plugin.name)}>
                      Install Module
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
