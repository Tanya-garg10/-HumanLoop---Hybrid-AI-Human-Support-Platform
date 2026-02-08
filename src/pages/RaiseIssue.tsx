import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const categories = [
  "Academic / Grades",
  "IT / Technical",
  "Financial Aid",
  "Housing",
  "Registration",
  "Library Services",
  "Other",
];

const priorities = ["Low", "Medium", "High", "Urgent"];

export default function RaiseIssue() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    category: "",
    priority: "Medium",
    subject: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.category || !form.subject || !form.description) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    // Generate mock ticket ID
    const ticketId = `UNI-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setSubmitted(true);
    toast({ title: `Ticket ${ticketId} created successfully!` });
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Issue Submitted!</h2>
          <p className="text-muted-foreground mb-8">
            Your ticket has been created. You'll receive a confirmation email shortly with your tracking number.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", studentId: "", category: "", priority: "Medium", subject: "", description: "" }); }} variant="outline" className="rounded-xl">
              Submit Another
            </Button>
            <Button asChild className="rounded-xl">
              <a href="/track-issues">Track Issues</a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Raise an Issue</h1>
            <p className="text-sm text-muted-foreground">Submit a support ticket and we'll help you out.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" className="rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email *</label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@university.edu" className="rounded-xl" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Student ID</label>
              <Input value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} placeholder="Optional" className="rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Category *</label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Priority</label>
            <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
              <SelectTrigger className="rounded-xl w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {priorities.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Subject *</label>
            <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Brief summary of your issue" className="rounded-xl" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Description *</label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Provide details about your issue..." rows={5} className="rounded-xl" />
          </div>

          <Button type="submit" size="lg" className="rounded-xl w-full sm:w-auto px-10">
            Submit Issue
          </Button>
        </form>
      </div>
    </div>
  );
}
