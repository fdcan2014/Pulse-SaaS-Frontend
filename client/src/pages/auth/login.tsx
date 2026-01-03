import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAppStore } from "@/lib/store";
import { MOCK_USERS } from "@/lib/mock-data";
import { useLocation } from "wouter";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Loader2, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const { login } = useAppStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "admin@pulse.com",
      password: "password123",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Find mock user
      const user = MOCK_USERS.find(u => u.email === values.email) || MOCK_USERS[0];
      
      login(user);
      
      toast({
        title: "Welcome back!",
        description: `Logged in as ${user.name}`,
      });
      
      setLocation("/");
      setIsLoading(false);
    }, 1000);
  }

  return (
    <AuthLayout>
      <div className="space-y-2 text-center lg:text-left mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Sign in</h1>
        <p className="text-muted-foreground">
          Enter your credentials to access your workspace.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">Email Address</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="name@example.com" 
                    {...field} 
                    className="bg-background/50 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-11"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="text-foreground/80">Password</FormLabel>
                  <a href="#" className="text-xs text-primary hover:text-primary/80 hover:underline">Forgot password?</a>
                </div>
                <FormControl>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    {...field} 
                    className="bg-background/50 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-11"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full h-11 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]" 
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <span className="flex items-center">
                Sign In <ArrowRight className="ml-2 h-4 w-4" />
              </span>
            )}
          </Button>

          <div className="text-center space-y-4">
             <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Demo Accounts</span>
                </div>
              </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div 
                className="p-2 rounded bg-white/5 hover:bg-white/10 cursor-pointer border border-white/5 transition-colors"
                onClick={() => form.setValue("email", "admin@pulse.com")}
              >
                <div className="font-medium text-foreground">Admin</div>
                <div className="text-muted-foreground truncate">admin@pulse.com</div>
              </div>
              <div 
                className="p-2 rounded bg-white/5 hover:bg-white/10 cursor-pointer border border-white/5 transition-colors"
                onClick={() => form.setValue("email", "manager@pulse.com")}
              >
                <div className="font-medium text-foreground">Manager</div>
                <div className="text-muted-foreground truncate">manager@pulse.com</div>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </AuthLayout>
  );
}
