import { Phone, Mail, MapPin, Clock, MessageCircle, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const channels = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with a support agent in real-time during business hours.",
    availability: "Mon–Fri, 8AM–6PM",
    action: "Start Chat",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Call our helpdesk for immediate assistance with urgent issues.",
    availability: "Mon–Fri, 9AM–5PM",
    action: "Call Now",
    detail: "+1 (555) 123-4567",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Video,
    title: "Video Consultation",
    description: "Book a face-to-face virtual meeting with a specialist advisor.",
    availability: "By appointment",
    action: "Schedule Meeting",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Send a detailed message and receive a response within 24 hours.",
    availability: "24/7 — Response in 24h",
    action: "Send Email",
    detail: "support@university.edu",
    color: "text-success",
    bg: "bg-success/10",
  },
];

const departments = [
  { name: "Academic Affairs", desc: "Grades, enrollment, academic policies", location: "Building A, Room 102" },
  { name: "IT Help Desk", desc: "Technical issues, account access, software", location: "Library, Ground Floor" },
  { name: "Financial Aid Office", desc: "Scholarships, loans, payment plans", location: "Admin Building, Room 205" },
  { name: "Student Wellness", desc: "Counseling, health services, accessibility", location: "Wellness Center" },
];

export default function HumanSupport() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-3xl font-bold mb-3">Human Support</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            When AI isn't enough, our team is ready to help. Choose the channel that works best for you.
          </p>
        </div>

        {/* Channels */}
        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {channels.map((ch) => (
            <div key={ch.title} className="bg-card border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow">
              <div className={`w-11 h-11 rounded-xl ${ch.bg} flex items-center justify-center mb-4`}>
                <ch.icon className={`w-5 h-5 ${ch.color}`} />
              </div>
              <h3 className="font-semibold text-lg mb-1">{ch.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{ch.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Clock className="w-3.5 h-3.5" />
                {ch.availability}
              </div>
              {ch.detail && <p className="text-sm font-medium mb-3">{ch.detail}</p>}
              <Button variant="outline" className="rounded-xl" size="sm">
                {ch.action} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          ))}
        </div>

        {/* Departments */}
        <div>
          <h2 className="text-xl font-bold mb-6">Visit In Person</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {departments.map((d) => (
              <div key={d.name} className="bg-card border rounded-xl p-5 shadow-card">
                <h3 className="font-semibold mb-1">{d.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{d.desc}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  {d.location}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation banner */}
        <div className="mt-12 gradient-hero-soft border border-primary/10 rounded-2xl p-8 text-center">
          <h3 className="font-semibold text-lg mb-2">Can't find what you need?</h3>
          <p className="text-sm text-muted-foreground mb-5 max-w-md mx-auto">
            If your issue is complex or unresolved, you can escalate it directly to a department head.
          </p>
          <Button asChild className="rounded-xl">
            <Link to="/raise-issue">Escalate an Issue</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
