"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Wrench } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import type { OpenClawToolCall, OpenClawToolResult } from "@/lib/openclaw";

interface ToolCallProps {
  toolCall: OpenClawToolCall;
  toolResult?: OpenClawToolResult;
}

export function ToolCall({ toolCall, toolResult }: ToolCallProps) {
  const [isOpen, setIsOpen] = useState(false);

  let parsedArgs: unknown;
  try {
    parsedArgs = JSON.parse(toolCall.function.arguments);
  } catch {
    parsedArgs = toolCall.function.arguments;
  }

  let parsedResult: unknown;
  if (toolResult?.content) {
    try {
      parsedResult = JSON.parse(toolResult.content);
    } catch {
      parsedResult = toolResult.content;
    }
  }

  const hasResult = !!toolResult;
  const isError = hasResult && typeof parsedResult === "object" && 
    parsedResult !== null && "error" in parsedResult;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="rounded-lg border bg-muted/50 overflow-hidden">
        <CollapsibleTrigger asChild>
          <button className="flex items-center gap-2 w-full px-3 py-2 text-left hover:bg-muted transition-colors">
            {isOpen ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <Wrench className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{toolCall.function.name}</span>
            {hasResult && (
              <Badge 
                variant={isError ? "destructive" : "secondary"} 
                className="ml-auto text-xs"
              >
                {isError ? "Error" : "Success"}
              </Badge>
            )}
            {!hasResult && (
              <Badge variant="outline" className="ml-auto text-xs">
                Pending
              </Badge>
            )}
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-3 pb-3 space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">Arguments</p>
              <pre className="text-xs bg-background rounded p-2 overflow-x-auto">
                <code>{JSON.stringify(parsedArgs, null, 2)}</code>
              </pre>
            </div>
            {hasResult && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">Result</p>
                <pre className={`text-xs rounded p-2 overflow-x-auto ${
                  isError ? "bg-destructive/10 text-destructive" : "bg-background"
                }`}>
                  <code>{JSON.stringify(parsedResult, null, 2)}</code>
                </pre>
              </div>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
