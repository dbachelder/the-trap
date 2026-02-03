import Link from "next/link";
import { openclaw, type OpenClawSession } from "@/lib/openclaw";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Clock, MessageSquare } from "lucide-react";

function getStatusBadgeVariant(status: string) {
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
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
}

function truncateId(id: string) {
  return id.length > 12 ? `${id.slice(0, 8)}...` : id;
}

export default async function SessionsPage() {
  let sessions: OpenClawSession[] = [];
  let error: string | null = null;

  try {
    sessions = await openclaw.listSessions();
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to fetch sessions";
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Sessions</h1>
          <p className="text-muted-foreground mt-1">
            View and manage OpenClaw sessions
          </p>
        </div>
      </div>

      {error && (
        <Card className="mb-6 border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive">Error loading sessions: {error}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Make sure the OpenClaw gateway is running on port 18789
            </p>
          </CardContent>
        </Card>
      )}

      {sessions.length === 0 && !error && (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <p className="text-muted-foreground">No sessions found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Sessions will appear here when agents start running
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {sessions.map((session) => (
          <Link key={session.id} href={`/sessions/${session.id}`}>
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{truncateId(session.id)}</span>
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
                      <p className="text-sm text-muted-foreground mt-1">
                        {session.model}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{session.messageCount} messages</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      <span>{session.tokenCount.total.toLocaleString()} tokens</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{formatDuration(session.startTime, session.endTime)}</span>
                    </div>
                    <Button variant="ghost" size="icon">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
