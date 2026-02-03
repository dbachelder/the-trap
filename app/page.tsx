import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Activity, Layers } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to The Trap</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Dashboard for OpenClaw — monitor sessions, view transcripts, and analyze agent interactions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Terminal className="h-5 w-5 text-primary" />
            </div>
            <CardTitle>Sessions</CardTitle>
            <CardDescription>
              View all agent sessions with detailed transcripts and metadata
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/sessions">
              <Button variant="outline" className="w-full">
                Browse Sessions
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <CardTitle>Real-time</CardTitle>
            <CardDescription>
              Monitor active sessions with live updates and streaming transcripts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/sessions">
              <Button variant="outline" className="w-full">
                View Active
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Layers className="h-5 w-5 text-primary" />
            </div>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>
              Track token usage, model performance, and session metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" disabled>
              Coming Soon
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
