"use client";

import { User, Bot, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ToolCall } from "./tool-call";
import type { OpenClawMessage } from "@/lib/openclaw";

interface MessageBubbleProps {
  message: OpenClawMessage;
  index: number;
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";
  const isSystem = message.role === "system";

  const hasToolCalls = message.tool_calls && message.tool_calls.length > 0;
  const hasToolResults = message.tool_results && message.tool_results.length > 0;

  return (
    <div
      className={cn(
        "flex gap-4 py-4",
        isUser && "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isUser && "bg-primary",
          isAssistant && "bg-secondary",
          isSystem && "bg-muted"
        )}
      >
        {isUser && <User className="h-4 w-4 text-primary-foreground" />}
        {isAssistant && <Bot className="h-4 w-4 text-secondary-foreground" />}
        {isSystem && <Cpu className="h-4 w-4 text-muted-foreground" />}
      </div>

      {/* Message Content */}
      <div className={cn(
        "flex-1 space-y-2 min-w-0",
        isUser && "text-right"
      )}>
        {/* Header */}
        <div className={cn(
          "flex items-center gap-2",
          isUser && "justify-end"
        )}>
          <Badge variant="outline" className="text-xs capitalize">
            {message.role}
          </Badge>
          {message.timestamp && (
            <span className="text-xs text-muted-foreground">
              {new Date(message.timestamp).toLocaleTimeString()}
            </span>
          )}
        </div>

        {/* Content */}
        {message.content && (
          <div
            className={cn(
              "inline-block max-w-full rounded-lg px-4 py-2 text-sm",
              isUser && "bg-primary text-primary-foreground text-left",
              isAssistant && "bg-muted",
              isSystem && "bg-muted/50 border border-dashed text-muted-foreground italic"
            )}
          >
            <pre className="whitespace-pre-wrap font-sans break-words">
              {message.content}
            </pre>
          </div>
        )}

        {/* Tool Calls */}
        {hasToolCalls && (
          <div className={cn(
            "space-y-2",
            isUser ? "text-left" : "text-left"
          )}>
            {message.tool_calls?.map((toolCall, toolIndex) => {
              const toolResult = message.tool_results?.find(
                (r) => r.tool_call_id === toolCall.id
              );
              return (
                <ToolCall
                  key={`${toolCall.id}-${toolIndex}`}
                  toolCall={toolCall}
                  toolResult={toolResult}
                />
              );
            })}
          </div>
        )}

        {/* Orphaned Tool Results (shouldn't happen but handle gracefully) */}
        {hasToolResults && !hasToolCalls && (
          <div className="text-left space-y-2">
            {message.tool_results?.map((result, resultIndex) => (
              <div
                key={`${result.tool_call_id}-${resultIndex}`}
                className="rounded-lg border bg-muted/50 p-3"
              >
                <p className="text-xs font-medium text-muted-foreground mb-1">
                  Tool Result (orphaned)
                </p>
                <pre className="text-xs bg-background rounded p-2 overflow-x-auto">
                  <code>{result.content}</code>
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
