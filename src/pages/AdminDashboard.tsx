import { useState } from "react";
import { LayoutDashboard, Users, FileText, AlertCircle, CheckCircle, Clock, ArrowUpRight, TrendingUp, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const stats = [
  { label: "Total Tickets", value: "247", change: "+12 today", icon: FileText, color: "text-primary", bg: "bg-primary/10" },
  { label: "Open", value: "43", change: "18 high priority", icon: Clock, color: "text-accent", bg: "bg-accent/10" },
  { label: "In Progress", value: "28", change: "Avg 4h response", icon: ArrowUpRight, color: "text-secondary", bg: "bg-secondary/10" },
  { label: "Resolved", value: "176", change: "95% satisfaction", icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
];

type Ticket = {
  id: string;
  student: string;
  subject: string;
  category: string;
  status: "open" | "in-progress" | "escalated" | "resolved";
  priority: "Low" | "Medium" | "High" | "Urgent";
  assignee: string;
  date: string;
};

const tickets: Ticket[] = [
  { id: "UNI-5D0C7F", student: "Alex Rivera", subject: "Housing maintenance — heating issue", category: "Housing", status: "escalated", priority: "Urgent", assignee: "Maria Chen", date: "Feb 4" },
  { id: "UNI-8A3F1C", student: "Sam Williams", subject: "Cannot access CS301 course materials", category: "IT / Technical", status: "in-progress", priority: "High", assignee: "David Lee", date: "Feb 6" },
  { id: "UNI-4E9B6A", student: "Jordan Patel", subject: "Grade discrepancy — Biology 201", category: "Academic", status: "in-progress", priority: "High", assignee: "Prof. Taylor", date: "Feb 3" },
  { id: "UNI-7B2E9D", student: "Taylor Brooks", subject: "Financial aid status inquiry", category: "Financial Aid", status: "open", priority: "Medium", assignee: "Unassigned", date: "Feb 5" },
  { id: "UNI-6C1D8E", student: "Morgan Kim", subject: "Library overdue fee dispute", category: "Library", status: "resolved", priority: "Low", assignee: "Lisa Park", date: "Feb 1" },
  { id: "UNI-3F8A2B", student: "Casey Nguyen", subject: "Registration hold on account", category: "Registration", status: "open", priority: "High", assignee: "Unassigned", date: "Feb 7" },
];

const statusColors: Record<string, string> = {
  open: "bg-accent/10 text-accent-foreground border-accent/30",
  "in-progress": "bg-primary/10 text-primary border-primary/30",
  escalated: "bg-destructive/10 text-destructive border-destructive/30",
  resolved: "bg-success/10 text-success border-success/30",
};

const priorityColors: Record<string, string> = {
  Low: "bg-muted text-muted-foreground",
  Medium: "bg-accent/10 text-accent-foreground",
  High: "bg-destructive/10 text-destructive",
  Urgent: "bg-destructive text-destructive-foreground",
};

export default function AdminDashboard() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filtered = tickets.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage and resolve support tickets across departments.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-card border rounded-2xl p-5 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                </div>
              </div>
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 rounded-xl h-9 text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="escalated">Escalated</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40 rounded-xl h-9 text-sm"><SelectValue placeholder="Priority" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground ml-auto">{filtered.length} ticket{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Table */}
        <div className="bg-card border rounded-2xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Ticket</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden md:table-cell">Category</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Priority</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden lg:table-cell">Assignee</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                      <p className="font-medium text-sm mt-0.5 truncate max-w-[200px]">{t.subject}</p>
                    </td>
                    <td className="py-3 px-4 text-sm">{t.student}</td>
                    <td className="py-3 px-4 text-sm hidden md:table-cell">{t.category}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={`text-xs ${statusColors[t.status]}`}>
                        {t.status === "in-progress" ? "In Progress" : t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <Badge className={`text-xs ${priorityColors[t.priority]}`}>{t.priority}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm hidden lg:table-cell text-muted-foreground">{t.assignee}</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="text-xs rounded-lg">View</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
