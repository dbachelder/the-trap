import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Hash, Cpu, Activity, MessageSquare } from "lucide-react";
import Link from "next/link";
import { openclaw, type OpenClawSession } from "@/lib/openclaw";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TranscriptViewer } from "@/components/sessions/transcript-viewer";

interface SessionPageProps {
  params: Promise<{
    id: string;
  }>;
}

function getStatusColor(status: OpenClawSession["status"]) {
  switch (status) {
    case "active":
      return "bg-green-500";
    case "completed":
      return "bg-blue-500";
    case "error":
      return "bg-red-500";
    case "idle":
      return "bg-gray-400";
    default:
      return "bg-gray-400";
  }
}

function getStatusBadgeVariant(status: OpenClawSession["status"]) {
  switch (status) {
    case "active":
      return "default";
    case "completed":
      return "secondary";
    case "error":
      return "destructive";
    case "idle":
      return "outline";
    default:
      return "outline";
  }
}

function formatDuration(startTime: string, endTime?: string) {
  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date();
  const diff = end.getTime() - start.getTime();
  
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
}

export default async function SessionPage({ params }: SessionPageProps) {
  const { id } = await params;
  
  let session: OpenClawSession;
  
  try {
    session = await openclaw.getSessionHistory(id);
  } catch (error) {
    // If session not found, show 404
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/sessions">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold">Session Details</h1>
                <Badge variant={getStatusBadgeVariant(session.status)}>
                  {session.status}
                </Badge>
                {session.status === "active" && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                <Hash className="h-3 w-3" />
                {session.id}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Session Metadata */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Session Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Model */}
                <div className="flex items-start gap-3">
                  <Cpu className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Model</p>
                    <p className="text-sm font-medium">{session.model}</p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-medium">
                      {formatDuration(session.startTime, session.endTime)}
                    </p>
                  </div>
                </div>

                {/* Message Count */}
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Messages</p>
                    <p className="text-sm font-medium">{session.messageCount}</p>
                  </div>
                </div>

                <Separator />

                {/* Token Count */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Token Usage</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Input</span>
                      <span className="font-medium">{session.tokenCount.input.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Output</span>
                      <span className="font-medium">{session.tokenCount.output.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm border-t pt-2">
                      <span className="text-muted-foreground">Total</span>
                      <span className="font-medium">{session.tokenCount.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Timestamps */}
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Started</p>
                    <p className="text-sm">
                      {new Date(session.startTime).toLocaleString()}
                    </p>
                  </div>
                  {session.endTime && (
                    <div>
                      <p className="text-xs text-muted-foreground">Ended</p>
                      <p className="text-sm">
                        {new Date(session.endTime).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main - Transcript */}
          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-200px)]">
              <CardHeader className="pb-3 border-b">
                <CardTitle className="text-sm font-medium">Transcript</CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[calc(100%-60px)]">
                <TranscriptViewer messages={session.messages} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
