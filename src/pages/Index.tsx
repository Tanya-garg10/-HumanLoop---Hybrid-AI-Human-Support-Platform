import { Link } from "react-router-dom";
import { FileText, Search, Users, MessageCircle, ArrowRight, Shield, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageCircle,
    title: "AI-Powered Help",
    description: "Get instant answers to common questions from our smart campus assistant, available 24/7.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: FileText,
    title: "Raise an Issue",
    description: "Submit academic, technical, or administrative issues with our streamlined ticket system.",
    color: "text-secondary",
    bg: "bg-secondary/10",
    link: "/raise-issue",
  },
  {
    icon: Search,
    title: "Track Progress",
    description: "Monitor your support tickets in real-time and receive updates at every stage.",
    color: "text-accent",
    bg: "bg-accent/10",
    link: "/track-issues",
  },
  {
    icon: Users,
    title: "Human Support",
    description: "Connect directly with advisors, IT staff, or counselors when you need personal attention.",
    color: "text-success",
    bg: "bg-success/10",
    link: "/human-support",
  },
];

const stats = [
  { icon: Zap, value: "< 2 min", label: "Avg. AI response time" },
  { icon: Clock, value: "24/7", label: "Always available" },
  { icon: Shield, value: "95%", label: "Issues resolved" },
];

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-[0.04]" />
        <div className="container mx-auto px-4 pt-20 pb-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              AI + Human Support Combined
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              Campus Support,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Get instant AI-powered help or connect with real advisors. We're here to make your university experience smoother.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="rounded-xl px-8 text-base">
                <Link to="/raise-issue">
                  Raise an Issue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl px-8 text-base">
                <Link to="/track-issues">Track My Issues</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="max-w-2xl mx-auto mt-16 grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">How We Help</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Multiple channels of support designed to resolve your concerns quickly and effectively.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-background rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow group"
              >
                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                {f.link && (
                  <Link
                    to={f.link}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4 group-hover:gap-2 transition-all"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center gradient-hero rounded-3xl p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Need help right now?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
              Our AI assistant is ready to help, or submit a ticket and we'll get back to you promptly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="rounded-xl px-8">
                <Link to="/raise-issue">Submit a Ticket</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-xl px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/human-support">Talk to Someone</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
