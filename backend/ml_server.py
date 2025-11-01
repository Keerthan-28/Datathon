# backend/ml_server.py
from fastapi import FastAPI, Depends
from pydantic import BaseModel
import numpy as np
import joblib
from fastapi.middleware.cors import CORSMiddleware
import random
import sqlite3
from datetime import datetime, timedelta
from typing import List, Tuple    

# -------------------
# Load ML models
# -------------------
credit_model = joblib.load("models/credit_model.pkl")
fraud_model = joblib.load("models/fraud_model.pkl")

# -------------------
# FastAPI setup
# -------------------
app = FastAPI(title="FinSight ML Backend")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Or ["http://localhost:5173"] if using Vite dev server
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------
# Request Models
# -------------------
class CreditRequest(BaseModel):
    txn_count: int
    avg_txn_amount: float
    days_active: int

class FraudRequest(BaseModel):
    txn_count: int
    txn_amount: float
    days_active: int

class ChatRequest(BaseModel):
    user_id: str
    message: str

# -------------------
# Routes
# -------------------
@app.get("/")
def root():
    return {"message": "🟢 FinSight ML Backend running!"}

@app.post("/api/ml/credit")
def predict_credit(req: CreditRequest, db: sqlite3.Connection = Depends(get_db)):
    user_id = req.user_id
    txn_data = get_transactions_for_user(user_id, db)

    if not txn_data:
        return {"credit_score": 0}  # or some default/error handling

    txn_count = len(txn_data)
    avg_txn_amount = sum([float(t[0]) for t in txn_data]) / txn_count if txn_count > 0 else 0
    
    # Convert timestamps to dates
    dates = [datetime.strptime(t[1], "%Y-%m-%d %H:%M:%S") for t in txn_data]
    days_active = (max(dates) - min(dates)).days if dates else 0
    features = np.array([[req.txn_count, req.avg_txn_amount, req.days_active]])
    score = credit_model.predict(features)[0]
    return {"credit_score": round(score)}

@app.post("/api/ml/fraud")
def predict_fraud(req: FraudRequest):
    features = np.array([[req.txn_count, req.txn_amount, req.days_active]])
    prediction = fraud_model.predict(features)[0]
    suspicious = bool(prediction)
    return {"suspicious": suspicious}

@app.post("/api/ml/chat")
def chat(req: ChatRequest):
    tips = [
        "💡 Track monthly expenses to improve savings.",
        "📊 Paying EMIs on time boosts your credit score.",
        "🧠 Diversify investments to reduce risk.",
        "💳 Keep credit utilization below 30%.",
        "🏦 Enable auto-pay to avoid late fees.",
    ]
    reply = random.choice(tips)
    return {"reply": reply}
