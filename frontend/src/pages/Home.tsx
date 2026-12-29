import * as React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, BarChart3, Users, ShieldCheck, Zap, Leaf } from "lucide-react";

export function Home() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-input bg-gradient-to-br from-carbon-900/80 to-slate-950 p-8 md:p-12 shadow-2xl">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance tracking-tight">
              Measure your footprint. <span className="text-carbon-400">Reduce your impact.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Carbon Coach is a conversational AI that turns your daily activities — travel, meals, energy
              use, and waste — into verified kg CO2e metrics. Zero math hallucinations, every number sourced.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/chat">
                <Button size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5 mr-2" /> Start Tracking
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <BarChart3 className="h-5 w-5 mr-2" /> View Dashboard
              </Button>
            </div>
          </div>
          <div className="hidden md:block w-96">
            <Card className="p-6">
              <CardHeader>
                <CardTitle>Live Demo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-carbon-600/20 flex items-center justify-center shrink-0">
                    <span className="text-carbon-400 font-bold text-xs">You</span>
                  </div>
                  <p className="text-sm text-muted-foreground">"I took the bus 12 km and ran the AC 4 hours."</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-carbon-100 dark:bg-carbon-900 flex items-center justify-center shrink-0">
                    <span className="text-carbon-600 font-bold text-xs">C</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    "That's <span className="font-bold text-carbon-600 dark:text-carbon-400">4.94 kg CO2e</span> today — below the 5.21 kg benchmark."
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features */}
      <h2 className="text-2xl font-bold text-foreground">Why Carbon Coach</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard icon={Zap} color="bg-blue-500" title="Zero Math Hallucinations" description="All calculations run in pure Python via verified emission factors — the LLM never computes numbers." />
        <FeatureCard icon={ShieldCheck} color="bg-emerald-500" title="Number Auditor" description="Every figure in the response is validated against tool outputs before it reaches you." />
        <FeatureCard icon={Leaf} color="bg-green-500" title="Verified Factors" description="Emission factors from ARAI, BEE, CEA, CPCB, ICAR, Poore & Nemecek — all cited in responses." />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard icon={BarChart3} color="bg-indigo-500" title="Campus Leaderboards" description="Compete per-capita with your hostel or department. Lower emissions, higher rank." />
        <FeatureCard icon={Users} color="bg-purple-500" title="Multilingual" description="Hindi, Telugu, and English — with numerical figures and units preserved exactly." />
        <FeatureCard icon={MessageCircle} color="bg-rose-500" title="Conversational AI" description="Natural language tracking with clarification, memory, and personalized reduction tips." />
      </div>

      {/* CTA */}
      <div className="rounded-2xl border border-input bg-background p-8 md:p-12">
        <h3 className="text-xl font-bold text-foreground">Ready to track your carbon?</h3>
        <p className="mt-2 text-muted-foreground">Join thousands of students measuring and reducing their campus footprint.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/chat">
            <Button>Start a Conversation</Button>
          </Link>
          <Link to="/leaderboard">
            <Button variant="outline">See the Leaderboard</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, color, title, description }: { icon: React.ElementType; color: string; title: string; description: string }) {
  return (
    <Card className="rounded-2xl shadow-card p-6">
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${color} mb-4`}>
        <Icon className="h-5 w-5 text-white" />
      </div>
      <h4 className="font-semibold text-foreground">{title}</h4>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  );
}
