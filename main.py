
import os
from typing import List, Optional
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
import uvicorn

# Load environment variables
load_dotenv()

# Setup
app = FastAPI(title="AERA Industrial Backend")
api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise ValueError("GROQ_API_KEY environment variable is not set. Create a .env file with GROQ_API_KEY=your_key")

# CORS Middleware - Allow React dev server to communicate with backend
app.add_middleware(
    CORSMiddleware,
    # Allow the local Vite dev server origins (include port 3001 used when 3000 is occupied)
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# --- MODELS ---

class ChatRequest(BaseModel):
    message: str

    @field_validator('message')
    @classmethod
    def validate_message(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError('Message cannot be empty')
        if len(v) > 5000:
            raise ValueError('Message too long (max 5000 characters)')
        return v.strip()

# --- API ROUTES ---

@app.post("/chat")
async def chat_endpoint(req: ChatRequest):
    try:
        from services.groq_service import groq_service
        result = await groq_service.send_message(req.message)
        return JSONResponse(result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
