# Simple rule-based fraud detector
from typing import Dict


def simple_fraud_check(txn: Dict) -> Dict:
    # txn: {user_id, txn_amount, txn_time}
    amount = float(txn.get("txn_amount", 0))
    if amount > 100000:  # arbitrary high threshold
        return {"suspicious": True, "reason": "High transaction amount"}

    # you can add more rules: velocity, out-of-pattern merchant, blacklisted countries, etc.
    return {"suspicious": False, "reason": None}
