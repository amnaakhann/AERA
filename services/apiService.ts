// API Service for communicating with FastAPI backend
// All AI requests go through the backend to keep API keys secure

export interface ChatResponse {
  text: string;
  toolCalls?: string[];
  error?: string;
}

export interface ToolCall {
  name: string;
  args: any;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    // Use backend URL (default to localhost:8000)
    this.baseUrl = 'http://localhost:8000';
  }

  async sendMessage(
    message: string,
    onToolCall?: (call: ToolCall) => void
  ): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // If there were tool calls, notify the callback
      if (data.toolCalls && data.toolCalls.length > 0 && onToolCall) {
        data.toolCalls.forEach((toolName: string) => {
          onToolCall({ name: toolName, args: {} });
        });
      }

      return {
        text: data.text || 'No response received.',
        toolCalls: data.toolCalls || [],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        text: 'Unable to connect to AI backend. Please ensure the backend server is running.',
        error: errorMessage,
      };
    }
  }
}

export const apiService = new ApiService();
