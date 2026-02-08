import { useState } from "react";
import { Search, Clock, CheckCircle, AlertCircle, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type Issue = {
  id: string;
  subject: string;
  category: string;
  status: "open" | "in-progress" | "resolved" | "escalated";
  priority: string;
  date: string;
  lastUpdate: string;
};

const mockIssues: Issue[] = [
  { id: "UNI-8A3F1C", subject: "Unable to access course materials for CS301", category: "IT / Technical", status: "in-progress", priority: "High", date: "2026-02-06", lastUpdate: "2 hours ago" },
  { id: "UNI-7B2E9D", subject: "Financial aid application status inquiry", category: "Financial Aid", status: "open", priority: "Medium", date: "2026-02-05", lastUpdate: "1 day ago" },
  { id: "UNI-6C1D8E", subject: "Library book overdue fee dispute", category: "Library Services", status: "resolved", priority: "Low", date: "2026-02-01", lastUpdate: "3 days ago" },
  { id: "UNI-5D0C7F", subject: "Housing maintenance request — heating issue", category: "Housing", status: "escalated", priority: "Urgent", date: "2026-02-04", lastUpdate: "5 hours ago" },
  { id: "UNI-4E9B6A", subject: "Grade discrepancy in Biology 201 midterm", category: "Academic / Grades", status: "in-progress", priority: "High", date: "2026-02-03", lastUpdate: "12 hours ago" },
];

const statusConfig = {
  open: { label: "Open", icon: Clock, class: "bg-accent/10 text-accent-foreground border-accent/30" },
  "in-progress": { label: "In Progress", icon: ArrowUpRight, class: "bg-primary/10 text-primary border-primary/30" },
  resolved: { label: "Resolved", icon: CheckCircle, class: "bg-success/10 text-success border-success/30" },
  escalated: { label: "Escalated", icon: AlertCircle, class: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function TrackIssues() {
  const [query, setQuery] = useState("");

  const filtered = mockIssues.filter(
    (i) =>
      i.id.toLowerCase().includes(query.toLowerCase()) ||
      i.subject.toLowerCase().includes(query.toLowerCase()) ||
      i.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Search className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Track Issues</h1>
            <p className="text-sm text-muted-foreground">Search and monitor the status of your support tickets.</p>
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ticket ID, subject, or category..."
            className="pl-11 rounded-xl h-12"
          />
        </div>

        <div className="space-y-3">
          {filtered.map((issue) => {
            const sc = statusConfig[issue.status];
            return (
              <div
                key={issue.id}
                className="bg-card border rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono text-muted-foreground">{issue.id}</span>
                      <Badge variant="outline" className="text-xs">{issue.category}</Badge>
                      <Badge variant="outline" className="text-xs">{issue.priority}</Badge>
                    </div>
                    <h3 className="font-medium text-sm truncate">{issue.subject}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">Updated {issue.lastUpdate}</span>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${sc.class}`}>
                      <sc.icon className="w-3 h-3" />
                      {sc.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p>No issues found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
