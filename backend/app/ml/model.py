import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
import joblib


def train_baseline(save_path: str = "../ml/saved_models/baseline_credit_model.pkl"):
    # Small synthetic example: treat sample_transactions.csv as features + target
    df = pd.read_csv("../ml/data/sample_transactions.csv")
    # expected columns: user_id, txn_count, avg_txn_amount, days_active, label
    features = ["txn_count", "avg_txn_amount", "days_active"]
    X = df[features]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("rf", RandomForestClassifier(n_estimators=100, random_state=42))
    ])

    pipe.fit(X_train, y_train)

    joblib.dump(pipe, save_path)
    print("Saved baseline model to", save_path)


if __name__ == "__main__":
    train_baseline()
