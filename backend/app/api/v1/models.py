from pydantic import BaseModel
from typing import Optional


class CreditRequest(BaseModel):
    txn_count: int
    avg_txn_amount: float
    days_active: int


class CreditResponse(BaseModel):
    credit_score: float


class ChatRequest(BaseModel):
    user_id: str
    message: str


class ChatResponse(BaseModel):
    reply: str


class FraudRequest(BaseModel):
    user_id: str
    txn_amount: float
    txn_time: Optional[str]


class FraudResponse(BaseModel):
    suspicious: bool
    reason: Optional[str]
