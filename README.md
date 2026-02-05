# AERA | Industrial RAG & Agent Console

A sophisticated industrial management platform featuring RAG-powered technical documentation search and agentic equipment diagnostics powered by **Groq**.

![GHBanner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## Architecture Overview

- **Frontend**: React (Vite) + TypeScript + Tailwind CSS (Port 3000)
- **Backend**: FastAPI (Python) + Pydantic (Port 8000)
- **AI Core**: Groq LLaMA 3.3 (70B) Inference

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Python (3.9+)
- Groq API Key

### 1. Backend Setup
1. Create a virtual environment:
   `python -m venv .venv`
2. Activate it:
   - Windows: `.venv\Scripts\activate`
   - Unix: `source .venv/bin/activate`
3. Install dependencies:
   `pip install -r requirements.txt`
4. Configure environment:
   - Copy `.env.example` to `.env`
   - Add your `GROQ_API_KEY` to `.env`
5. Run the backend:
   `python main.py` (Runs on http://localhost:8000)

### 2. Frontend Setup
1. Install dependencies:
   `npm install`
2. Run the development server:
   `npm run dev` (Runs on http://localhost:3000)

## Security Note

API keys are managed via the `.env` file on the backend. Never commit your `.env` file. A `.env.example` is provided for reference.
