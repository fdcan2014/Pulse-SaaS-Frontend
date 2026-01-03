import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut, 
  Box, 
  FileText,
  Menu
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { TenantSelector } from "@/components/shared/TenantSelector";
import { StoreSelector } from "@/components/shared/StoreSelector";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from "@/components/ui/sheet";

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { logout, currentUser, currentTenant } = useAppStore();

  const NAV_ITEMS = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/" },
    { label: "Inventory", icon: Box, href: "/inventory" },
    { label: "Sales (POS)", icon: ShoppingBag, href: "/pos" },
    { label: "Customers", icon: Users, href: "/customers" },
    { label: "Audit Logs", icon: FileText, href: "/audit" },
    { label: "Settings", icon: Settings, href: "/settings" },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border space-y-4">
        <div className="flex items-center gap-2 font-bold text-xl px-2">
          <div className="h-8 w-8 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground">
            P
          </div>
          PULSE
        </div>
        <div className="space-y-2">
          <div className="text-xs font-medium text-sidebar-foreground/50 px-2 uppercase tracking-wider">
            Context
          </div>
          <TenantSelector />
          <StoreSelector />
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            {currentUser?.name?.charAt(0) || "U"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{currentUser?.name}</p>
            <p className="text-xs text-sidebar-foreground/50 truncate">{currentUser?.email}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2 border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Log out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background flex items-center px-4 justify-between">
        <div className="flex items-center gap-2 font-bold text-lg">
          <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs">
            P
          </div>
          PULSE
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 border-r-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pt-16 lg:pt-0">
        <div className="h-full flex flex-col">
          <header className="h-16 border-b flex items-center px-6 sticky top-0 bg-background/80 backdrop-blur z-10 justify-between">
            <h1 className="text-lg font-semibold">
              {NAV_ITEMS.find(i => i.href === location)?.label || "Dashboard"}
            </h1>
            {/* Header actions can go here */}
          </header>
          <div className="flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
