import { AppLayout } from "@/layouts/AppLayout";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Search, Filter, Download } from "lucide-react";

const MOCK_LOGS = [
  { id: 1, action: "LOGIN", user: "Admin User", ip: "192.168.1.1", details: "Successful login", date: "2024-03-10 09:00:00", status: "success" },
  { id: 2, action: "UPDATE_STORE", user: "Admin User", ip: "192.168.1.1", details: "Changed store name", date: "2024-03-10 09:15:00", status: "success" },
  { id: 3, action: "DELETE_ITEM", user: "Store Manager", ip: "10.0.0.5", details: "Deleted SKU-123", date: "2024-03-10 10:30:00", status: "warning" },
  { id: 4, action: "LOGIN_FAILED", user: "Unknown", ip: "45.23.12.9", details: "Invalid password", date: "2024-03-10 11:00:00", status: "error" },
  { id: 5, action: "EXPORT_DATA", user: "Admin User", ip: "192.168.1.1", details: "Exported sales report", date: "2024-03-10 14:20:00", status: "success" },
];

export default function AuditLogPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gradient">Audit Logs</h1>
            <p className="text-muted-foreground mt-1">
              Track and monitor system activity across your organization.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="glass-card hover:bg-primary/20 hover:text-primary transition-all">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between glass-panel p-4 rounded-xl border border-white/5">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search logs..."
              className="pl-9 bg-background/50 border-white/10 focus:border-primary/50"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Select defaultValue="all">
              <SelectTrigger className="w-[150px] bg-background/50 border-white/10">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" className="bg-background/50 border-white/10 hover:bg-primary/20">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-white/5 glass-card overflow-hidden">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-muted-foreground font-semibold">Timestamp</TableHead>
                <TableHead className="text-muted-foreground font-semibold">Action</TableHead>
                <TableHead className="text-muted-foreground font-semibold">User</TableHead>
                <TableHead className="text-muted-foreground font-semibold">IP Address</TableHead>
                <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
                <TableHead className="text-right text-muted-foreground font-semibold">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_LOGS.map((log) => (
                <TableRow key={log.id} className="border-white/5 hover:bg-white/5 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground/80">
                    {log.date}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">{log.action}</TableCell>
                  <TableCell className="text-foreground/90">{log.user}</TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">{log.ip}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        log.status === "success" ? "default" : 
                        log.status === "error" ? "destructive" : "outline"
                      }
                      className={`uppercase text-[10px] tracking-wider font-bold ${
                        log.status === "success" ? "bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30 border-emerald-500/20" : 
                        log.status === "error" ? "bg-red-500/20 text-red-500 hover:bg-red-500/30 border-red-500/20" : 
                        "bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30 border-yellow-500/20"
                      }`}
                    >
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {log.details}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  );
}
