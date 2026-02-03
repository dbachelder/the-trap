// OpenClaw RPC Client
// Connects to OpenClaw Gateway for session history and other RPC calls

const GATEWAY_URL = process.env.OPENCLAW_GATEWAY_URL || "http://127.0.0.1:18789";
const GATEWAY_WS_URL = process.env.OPENCLAW_GATEWAY_WS_URL || "ws://127.0.0.1:18789";

export interface OpenClawMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
  tool_calls?: OpenClawToolCall[];
  tool_results?: OpenClawToolResult[];
}

export interface OpenClawToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

export interface OpenClawToolResult {
  tool_call_id: string;
  role: "tool";
  content: string;
  name?: string;
}

export interface OpenClawSession {
  id: string;
  model: string;
  status: "active" | "completed" | "error" | "idle";
  startTime: string;
  endTime?: string;
  messageCount: number;
  tokenCount: {
    input: number;
    output: number;
    total: number;
  };
  messages: OpenClawMessage[];
}

interface RPCRequest {
  jsonrpc: "2.0";
  method: string;
  params?: unknown;
  id: string | number;
}

interface RPCResponse<T = unknown> {
  jsonrpc: "2.0";
  result?: T;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
  id: string | number;
}

class OpenClawClient {
  private baseUrl: string;
  private wsUrl: string;

  constructor(baseUrl = GATEWAY_URL, wsUrl = GATEWAY_WS_URL) {
    this.baseUrl = baseUrl;
    this.wsUrl = wsUrl;
  }

  private async rpcCall<T>(method: string, params?: unknown): Promise<T> {
    const request: RPCRequest = {
      jsonrpc: "2.0",
      method,
      params,
      id: Math.random().toString(36).substring(7),
    };

    const response = await fetch(`${this.baseUrl}/rpc`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
    }

    const data: RPCResponse<T> = await response.json();

    if (data.error) {
      throw new Error(`RPC error ${data.error.code}: ${data.error.message}`);
    }

    if (data.result === undefined) {
      throw new Error("RPC response missing result");
    }

    return data.result;
  }

  /**
   * Fetch session history from OpenClaw Gateway
   * Uses the sessions.history RPC method
   */
  async getSessionHistory(sessionId: string): Promise<OpenClawSession> {
    const result = await this.rpcCall<{
      session: OpenClawSession;
    }>("sessions.history", { sessionId });

    return result.session;
  }

  /**
   * List all sessions
   */
  async listSessions(): Promise<OpenClawSession[]> {
    const result = await this.rpcCall<{
      sessions: OpenClawSession[];
    }>("sessions.list");

    return result.sessions;
  }

  /**
   * Get session status
   */
  async getSessionStatus(sessionId: string): Promise<OpenClawSession["status"]> {
    const result = await this.rpcCall<{
      status: OpenClawSession["status"];
    }>("sessions.status", { sessionId });

    return result.status;
  }
}

// Export singleton instance
export const openclaw = new OpenClawClient();

// Also export the class for custom instances
export { OpenClawClient };
