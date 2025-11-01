import joblib
import pandas as pd
from ..core.config import settings
from typing import Dict

_model = None


def load_model():
    global _model
    if _model is None:
        _model = joblib.load(settings.MODEL_PATH)
    return _model  # properly indented inside the function


def predict_credit(features: Dict[str, float]) -> Dict[str, float]:
    model = load_model()
    df = pd.DataFrame([features])
    proba = model.predict_proba(df)[0]
    score = float(proba[1])  # probability of being creditworthy (label=1)
    return {"credit_score": score}  # properly indented inside the function
