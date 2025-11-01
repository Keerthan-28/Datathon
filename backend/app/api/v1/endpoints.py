from fastapi import APIRouter
from app.api.v1.models import (
    CreditRequest, CreditResponse,
    ChatRequest, ChatResponse,
    FraudRequest, FraudResponse
)
from app.ml.predict import predict_credit
from app.services import fraud, chatbot

router = APIRouter()


@router.post("/credit", response_model=CreditResponse)
async def credit_score(req: CreditRequest):
    features = {
        "txn_count": req.txn_count,
        "avg_txn_amount": req.avg_txn_amount,
        "days_active": req.days_active,
    }
    result = predict_credit(features)
    return CreditResponse(credit_score=result["credit_score"])


@router.post("/fraud", response_model=FraudResponse)
async def fraud_check(req: FraudRequest):
    txn = req.dict()
    result = fraud.simple_fraud_check(txn)
    return FraudResponse(
        suspicious=result["suspicious"],
        reason=result["reason"]
    )


@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    res = chatbot.get_reply(req.message, user_id=req.user_id)
    return ChatResponse(reply=res["reply"])
