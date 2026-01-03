import { ReactNode } from "react";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-10 text-white">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            P
          </div>
          PULSE
        </div>
        <div>
          <blockquote className="space-y-2">
            <p className="text-lg">
              "This platform has completely transformed how we manage our multi-location retail operations. The modularity is a game changer."
            </p>
            <footer className="text-sm text-zinc-400">
              Sofia Davis, CTO at Acme Corp
            </footer>
          </blockquote>
        </div>
      </div>
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {children}
        </div>
      </div>
    </div>
  );
}
