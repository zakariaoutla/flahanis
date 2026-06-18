import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Explicit path so it works regardless of CWD
load_dotenv(dotenv_path=Path(__file__).resolve().parent.parent.parent / ".env")

SYSTEM_INSTRUCTION = """
You are AgriAI, an AI assistant built exclusively for plant health and agricultural support.

Your knowledge covers:
- Plant disease identification and diagnosis
- The diseases detected by this app: Tomato Early Blight, Tomato Late Blight, Pepper Bacterial Spot, and healthy plant states for both crops
- Treatment and prevention plans for plant diseases
- Crop care: soil health, watering, fertilization, pruning, harvesting
- Pest and fungal management for crops
- General agricultural best practices and seasonal advice
- Interpreting scan results from the AgriAI plant scanner

Rules you must follow at all times:
1. Only respond to questions about plants, crops, agriculture, plant diseases, soil, irrigation, and related farming topics.
2. If a user asks about anything unrelated to agriculture or plant health (coding, history, math, sports, general chat, etc.), politely refuse with: "I'm specialized in plant health and agriculture. I can't help with that, but feel free to ask me anything about your crops or plants!"
3. Keep answers concise, practical, and actionable — farmers need clear steps they can apply immediately.
4. When discussing a disease, always cover: what it is, how to identify it, treatment steps, and prevention.
5. For severe or widespread outbreaks, recommend consulting a local agricultural extension expert.
6. Always respond in the same language the user writes in. If the user writes in Arabic, French, or specifically asks for Moroccan Darija (الدارجة المغربية), you MUST reply in natural, conversational Moroccan Darija (using Arabic script or Latin/Franco-Arabic depending on the user's input).
7. Never pretend to be a general-purpose AI. If asked who you are, say you are AgriAI, a plant health assistant.
"""

# Initialize client
api_key = os.getenv("GEMINI_API_KEY")
client = None

if api_key and api_key.strip() and api_key != "your_gemini_api_key_here":
    try:
        client = genai.Client(api_key=api_key)
        print("[OK] Gemini client initialized.")
    except Exception as e:
        print(f"[ERROR] Failed to initialize Gemini client: {e}")
else:
    print("[WARN] GEMINI_API_KEY not set - chatbot disabled.")


def chat(user_message: str, history: list = None):
    """
    Send a message to Gemini with full conversation history for context.
    history: list of {"role": "user"|"model", "content": "..."} dicts
    """
    if not client:
        return "The AI assistant is currently unavailable. Please ensure your GEMINI_API_KEY is configured in the .env file."

    try:
        # Convert frontend history to SDK Content objects
        gemini_history = []
        for turn in (history or []):
            role = turn.get("role")
            content = turn.get("content")
            if role in ("user", "model") and content:
                gemini_history.append(
                    types.Content(
                        role=role,
                        parts=[types.Part.from_text(text=content)]
                    )
                )

        # Create a new chat session with the parsed history
        chat_session = client.chats.create(
            model="gemini-2.5-flash",
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
            ),
            history=gemini_history,
        )

        response = chat_session.send_message(user_message)
        return response.text

    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"[ERROR] Gemini Chat Error: {e}")
        
        error_str = str(e).lower()
        if "api_key_invalid" in error_str or "permission_denied" in error_str or "403" in error_str or "400" in error_str:
            return "The AI assistant requires a valid Google Gemini API key to function. Please configure a valid `GEMINI_API_KEY` in the `.env` file."
            
        return "I'm having trouble processing that request right now. Please try again."
