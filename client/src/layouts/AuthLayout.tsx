import { ReactNode } from "react";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="hidden lg:flex flex-col justify-between p-12 relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-linear-to-br from-primary to-purple-600 flex items-center justify-center text-white shadow-lg shadow-primary/25">
             <span className="font-bold text-xl">P</span>
          </div>
          <span className="font-bold text-2xl tracking-tight">PULSE</span>
        </div>
        
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold leading-tight mb-6 text-gradient">
            Orchestrate your entire operation from a single pulse.
          </h2>
          <blockquote className="space-y-4 glass-card p-6 rounded-2xl bg-white/5 border-white/10">
            <p className="text-lg text-muted-foreground leading-relaxed">
              "Switching to Pulse was the best decision for our franchise. The multi-tenant architecture allowed us to scale from 10 to 100 locations seamlessly."
            </p>
            <footer className="flex items-center gap-4 pt-2">
              <div className="h-10 w-10 rounded-full bg-white/10" />
              <div>
                <div className="font-semibold">Sofia Davis</div>
                <div className="text-xs text-muted-foreground">CTO at Acme Corp</div>
              </div>
            </footer>
          </blockquote>
        </div>

        <div className="text-sm text-muted-foreground">
          © 2026 Pulse Platform Inc.
        </div>
      </div>

      <div className="flex items-center justify-center p-8 relative z-10 backdrop-blur-3xl lg:backdrop-blur-none bg-background/50 lg:bg-transparent">
        <div className="w-full max-w-md space-y-8 glass-card p-8 rounded-2xl shadow-2xl shadow-black/40">
          {children}
        </div>
      </div>
    </div>
  );
}
