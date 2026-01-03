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
import { Box, Lock, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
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
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">Plugin Store</h1>
          <p className="text-muted-foreground mt-1">
            Extend your platform with additional modules and integrations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AVAILABLE_PLUGINS.map((plugin) => {
            const status = getFeatureStatus(plugin.id);
            const isLocked = status === 'locked';
            const isActive = status === 'active';

            return (
              <Card key={plugin.id} className={`glass-card border-white/5 transition-all duration-300 hover:scale-[1.02] ${isLocked ? "opacity-75 bg-muted/20 border-dashed" : "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"}`}>
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isActive ? "bg-emerald-500/20 text-emerald-500" : 
                      isLocked ? "bg-muted/50 text-muted-foreground" : 
                      "bg-primary/20 text-primary"
                    }`}>
                      {plugin.type === 'premium' && !isLocked && !isActive ? <Sparkles className="h-6 w-6" /> : <Box className="h-6 w-6" />}
                    </div>
                    {isLocked ? (
                      <Badge variant="outline" className="bg-background/50 border-muted">
                        <Lock className="mr-1 h-3 w-3" />
                        Locked
                      </Badge>
                    ) : isActive ? (
                      <Badge variant="default" className="bg-emerald-600/20 text-emerald-500 border-emerald-500/20 hover:bg-emerald-600/30">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Installed
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">Available</Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl">{plugin.name}</CardTitle>
                  <CardDescription className="h-10 line-clamp-2 mt-2 leading-relaxed">
                    {plugin.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm font-medium text-muted-foreground gap-4 bg-background/30 p-2 rounded-lg border border-white/5">
                    <span className="text-xs uppercase tracking-wider opacity-70">Version</span>
                    <span className="text-foreground">{plugin.version}</span>
                    <span className="w-px h-3 bg-white/10 mx-auto" />
                    <span className="text-xs uppercase tracking-wider opacity-70">Price</span>
                    <span className="text-foreground">{plugin.price}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  {isLocked ? (
                    <Button className="w-full bg-background/50 hover:bg-background border border-white/10" variant="outline" onClick={() => handleUpgrade(plugin.name)}>
                      Unlock Feature
                    </Button>
                  ) : isActive ? (
                    <Button className="w-full bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20" variant="ghost" disabled>
                      Active Module
                    </Button>
                  ) : (
                    <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" onClick={() => handleInstall(plugin.name)}>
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
