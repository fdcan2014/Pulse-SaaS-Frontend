import { useAppStore } from "@/lib/store";
import { AppLayout } from "@/layouts/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, ShoppingCart, Activity, ArrowUpRight, TrendingUp, ShoppingBag } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts";

const MOCK_CHART_DATA = [
  { name: "Mon", total: 2400, active: 1400 },
  { name: "Tue", total: 1398, active: 998 },
  { name: "Wed", total: 9800, active: 4800 },
  { name: "Thu", total: 3908, active: 2908 },
  { name: "Fri", total: 4800, active: 3800 },
  { name: "Sat", total: 3800, active: 2800 },
  { name: "Sun", total: 4300, active: 3300 },
];

export default function DashboardPage() {
  const { currentStore, currentTenant } = useAppStore();

  const StatCard = ({ title, value, sub, icon: Icon, trend }: any) => (
    <Card className="glass-card hover:border-primary/30 transition-colors cursor-default">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground mt-1">
          {trend && <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />}
          <span className={trend ? "text-emerald-500 font-medium" : ""}>{sub}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gradient">Dashboard</h2>
            <p className="text-muted-foreground mt-1">
              Performance overview for <span className="text-foreground font-medium">{currentStore?.name || "All Stores"}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
              Download Report
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="Total Revenue" 
            value="$45,231.89" 
            sub="+20.1% from last month" 
            icon={DollarSign}
            trend={true}
          />
          <StatCard 
            title="Active Users" 
            value="+2,350" 
            sub="+180.1% from last month" 
            icon={Users}
            trend={true}
          />
          <StatCard 
            title="Sales" 
            value="+12,234" 
            sub="+19% from last month" 
            icon={ShoppingCart}
            trend={true}
          />
          <StatCard 
            title="Active Now" 
            value="+573" 
            sub="+201 since last hour" 
            icon={Activity}
            trend={true}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 h-full">
          <Card className="col-span-4 glass-card border-white/5">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>
                Comparison of revenue vs active sessions
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_CHART_DATA}>
                    <defs>
                      <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="name"
                      stroke="#888888"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      dy={10}
                    />
                    <YAxis
                      stroke="#888888"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `$${value}`}
                      dx={-10}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        borderColor: 'hsl(var(--border))',
                        borderRadius: '12px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                      }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="total" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorTotal)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="active" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorActive)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-3 glass-card border-white/5 flex flex-col">
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
              <CardDescription>
                Latest transactions across all channels.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto pr-2">
              <div className="space-y-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <ShoppingBag className="h-5 w-5 opacity-70 group-hover:opacity-100" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                          Order #782{i}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          2 minutes ago
                        </p>
                      </div>
                    </div>
                    <div className="font-medium text-sm">+$249.00</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
