"use client";

import { useRef, useEffect } from "react";
import { MessageBubble } from "./message-bubble";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import type { OpenClawMessage } from "@/lib/openclaw";

interface TranscriptViewerProps {
  messages: OpenClawMessage[];
  isLoading?: boolean;
}

export function TranscriptViewer({ messages, isLoading }: TranscriptViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <div className="flex gap-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-16 w-3/4" />
          </div>
        </div>
        <div className="flex gap-4 flex-row-reverse">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="flex justify-end">
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="flex justify-end">
              <Skeleton className="h-12 w-1/2" />
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-20 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <div className="text-center">
          <p className="text-muted-foreground text-sm">No messages yet</p>
          <p className="text-muted-foreground text-xs mt-1">
            This session has no transcript data
          </p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full" ref={scrollRef}>
      <div className="p-4 space-y-2">
        {messages.map((message, index) => (
          <MessageBubble
            key={`${message.timestamp || index}-${index}`}
            message={message}
            index={index}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
