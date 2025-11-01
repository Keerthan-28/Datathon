# Minimal local-language chatbot stub (stateless)
from typing import Dict

responses = {
    "hi": "Hi! I can help with budgeting, credit score queries and fraud alerts. How can I help?",
    "credit": "You can get an alternative credit score by connecting your transaction data. We use transaction frequency and amounts.",
}


def get_reply(message: str, user_id: str = None) -> Dict:
    text = message.lower().strip()
    if "hi" in text or "hello" in text:
        reply = responses["hi"]
    elif "credit" in text:
        reply = responses["credit"]
    else:
        reply = "Sorry — I don't understand yet. Try: 'How do I improve my credit?'"
    return {"reply": reply}
