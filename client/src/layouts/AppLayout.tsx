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
  Menu,
  Bell,
  Search,
  Command
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TenantSelector } from "@/components/shared/TenantSelector";
import { StoreSelector } from "@/components/shared/StoreSelector";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
    <div className="flex flex-col h-full bg-sidebar/50 backdrop-blur-xl border-r border-sidebar-border">
      <div className="p-6 pb-2 space-y-6">
        <div className="flex items-center gap-3 px-2">
          <div className="h-10 w-10 rounded-xl bg-linear-to-br from-primary to-purple-600 flex items-center justify-center text-white shadow-lg shadow-primary/25">
            <span className="font-bold text-lg">P</span>
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight block leading-none">PULSE</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Platform</span>
          </div>
        </div>
        
        <div className="space-y-3 pt-2">
          <div className="px-2">
             <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-wider mb-2 block">Workspace</label>
             <TenantSelector />
          </div>
          <div className="px-2">
             <StoreSelector />
          </div>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="h-px bg-sidebar-border/50 w-full my-2" />
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-wider mb-2 block px-2">Menu</label>
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-3 mb-1 transition-all duration-200 ${
                  isActive 
                    ? "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary font-medium" 
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                }`}
              >
                <item.icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-card rounded-xl p-4 bg-linear-to-br from-sidebar-accent/50 to-transparent border-white/5">
          <div className="flex items-center gap-3 mb-3">
             <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                <AvatarFallback className="bg-primary/20 text-primary text-xs">
                  {currentUser?.name?.charAt(0) || "U"}
                </AvatarFallback>
             </Avatar>
             <div className="overflow-hidden">
               <p className="text-sm font-medium truncate">{currentUser?.name}</p>
               <p className="text-xs text-muted-foreground truncate">{currentUser?.role}</p>
             </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8"
            onClick={logout}
          >
            <LogOut className="h-3 w-3" />
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-72 shrink-0 relative z-20">
        <div className="fixed inset-y-0 w-72">
          <SidebarContent />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col relative z-10">
        {/* Top Navigation */}
        <header className="h-16 sticky top-0 z-50 glass-panel flex items-center justify-between px-4 lg:px-8 gap-4">
          <div className="flex items-center gap-4 lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 border-r-0 bg-transparent">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <span className="font-bold">PULSE</span>
          </div>

          <div className="hidden lg:flex items-center text-sm text-muted-foreground gap-2">
             <span className="hover:text-foreground transition-colors cursor-pointer">App</span>
             <span className="text-muted-foreground/40">/</span>
             <span className="text-foreground font-medium">{NAV_ITEMS.find(i => i.href === location)?.label || "Dashboard"}</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden md:flex relative max-w-xs w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search anything..." 
                className="pl-9 h-9 bg-secondary/50 border-transparent focus:bg-background focus:border-primary/50 transition-all rounded-lg" 
              />
              <div className="absolute right-2 top-2 hidden md:flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </div>
            </div>

            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground rounded-full">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background animate-pulse" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                    {currentUser?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={logout}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto space-y-8 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
