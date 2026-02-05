import os
import json
from typing import Any, Dict, List, Optional
from pydantic import BaseModel

try:
    from groq import Groq
except ImportError:
    Groq = None

from .mock_data import get_mock_telemetry, query_mock_manuals


# Response Models
class AgentResponse(BaseModel):
    text: str
    toolCalls: List[str] = []
    error: Optional[str] = None


SYSTEM_PROMPT = """You are AERA, a high-level industrial operations agent for a large manufacturing facility.
You act as the primary interface for an agentic industrial backend.

CORE DIRECTIVES:
1. ALWAYS use the 'getMachineTelemetry' tool if a user asks about the state of a specific machine.
2. ALWAYS use 'queryManuals' for technical troubleshooting or safety steps.
3. Be technical, safety-conscious, and precise.
4. If a machine is in WARNING or CRITICAL state, emphasize urgency.

RESPONSE FORMAT:
- Summarize telemetry data if retrieved.
- Provide actionable bullet points for maintenance.
- Reference the specific manual version if available."""

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "getMachineTelemetry",
            "description": "Retrieve real-time sensor data for a specific industrial machine by its ID.",
            "parameters": {
                "type": "object",
                "properties": {
                    "machineId": {
                        "type": "string",
                        "description": "The unique ID of the machine (e.g., TRB-001).",
                    },
                },
                "required": ["machineId"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "queryManuals",
            "description": "Search technical manuals and safety documentation using RAG.",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "The technical query or error code to search for.",
                    },
                },
                "required": ["query"],
            },
        },
    },
]


class GroqService:
    def __init__(self):
        self.api_key = os.environ.get("GROQ_API_KEY", "")
        self.client = Groq(api_key=self.api_key) if Groq and self.api_key else None
        self.conversation_history = [{"role": "system", "content": SYSTEM_PROMPT}]

    async def send_message(self, message: str) -> Dict[str, Any]:
        try:
            if not self.client:
                return await self._fallback_response(message)

            self.conversation_history.append({"role": "user", "content": message})

            response = self.client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=self.conversation_history,
                tools=TOOLS,
                tool_choice="auto",
                temperature=0.2,
            )

            assistant_message = response.choices[0].message
            tool_calls = assistant_message.tool_calls

            if tool_calls:
                self.conversation_history.append({
                    "role": "assistant",
                    "content": assistant_message.content or "",
                    "tool_calls": [{"id": tc.id, "type": "function", "function": {"name": tc.function.name, "arguments": tc.function.arguments}} for tc in tool_calls]
                })

                processed_tools = []
                for tc in tool_calls:
                    args = json.loads(tc.function.arguments)
                    processed_tools.append(tc.function.name)

                    # Execute mock tools
                    if tc.function.name == "getMachineTelemetry":
                        result = json.dumps(get_mock_telemetry(args.get("machineId", "")))
                    elif tc.function.name == "queryManuals":
                        result = query_mock_manuals(args.get("query", ""))
                    else:
                        result = "Unknown tool"

                    self.conversation_history.append({
                        "role": "tool",
                        "tool_call_id": tc.id,
                        "content": result,
                    })

                # Get final response
                final_response = self.client.chat.completions.create(
                    model="llama-3.3-70b-versatile",
                    messages=self.conversation_history,
                    temperature=0.2,
                )

                final_text = final_response.choices[0].message.content or ""
                self.conversation_history.append({"role": "assistant", "content": final_text})

                return {"text": final_text, "toolCalls": processed_tools}

            text = assistant_message.content or "No response received."
            self.conversation_history.append({"role": "assistant", "content": text})

            return {"text": text, "toolCalls": []}

        except Exception as e:
            error_msg = f"Groq API Error: {str(e)}"
            print(error_msg)
            return {"text": "Critical system failure. AI Core offline.", "error": str(e)}

    async def _fallback_response(self, message: str) -> Dict[str, Any]:
        """Fallback when Groq client is not available"""
        if "TRB-" in message or "CMP-" in message or "GEN-" in message:
            machine_id = None
            for part in message.split():
                if part.startswith(("TRB-", "CMP-", "GEN-")):
                    machine_id = part.strip().strip('.')
                    break
            telemetry = get_mock_telemetry(machine_id or "unknown")
            return {"text": f"Telemetry for {machine_id}: {json.dumps(telemetry)}", "toolCalls": ["getMachineTelemetry"]}

        if "manual" in message.lower() or "procedure" in message.lower():
            return {"text": query_mock_manuals(message), "toolCalls": ["queryManuals"]}

        return {"text": f"AERA Agent received: {message}", "toolCalls": []}


groq_service = GroqService()
