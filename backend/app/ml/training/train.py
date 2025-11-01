import sys
from pathlib import Path
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# ✅ Add project root to sys.path (so imports work properly)
sys.path.append(str(Path(__file__).resolve().parents[2]))

from app.core.config import settings

# Example training data — replace this with your actual dataset
def load_training_data():
    data = {
        "txn_count": [10, 20, 5, 50, 30, 15, 40],
        "avg_txn_amount": [2000, 5000, 800, 10000, 7000, 2500, 6000],
        "days_active": [30, 100, 10, 300, 150, 45, 250],
        "creditworthy": [1, 1, 0, 1, 1, 0, 1]
    }
    df = pd.DataFrame(data)
    return df

# ✅ Train model
def train_baseline():
    df = load_training_data()
    X = df[["txn_count", "avg_txn_amount", "days_active"]]
    y = df["creditworthy"]

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)

    model_path = Path(settings.MODEL_PATH)
    model_path.parent.mkdir(parents=True, exist_ok=True)

    joblib.dump(model, model_path)
    print(f"✅ Model trained and saved to: {model_path}")

if __name__ == "__main__":
    train_baseline()
