# train_models.py
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import mean_absolute_error, accuracy_score
import joblib

# Load dataset
df = pd.read_csv("synthetic_finance_data.csv")

# Split features and targets
X = df[['txn_count', 'avg_txn_amount', 'days_active']]
y_credit = df['credit_score']
y_fraud = df['fraud_label']

# Train/Test split
X_train, X_test, y_credit_train, y_credit_test, y_fraud_train, y_fraud_test = train_test_split(
    X, y_credit, y_fraud, test_size=0.2, random_state=42
)

# Credit Score Model
credit_model = RandomForestRegressor(n_estimators=100, random_state=42)
credit_model.fit(X_train, y_credit_train)

y_pred_credit = credit_model.predict(X_test)
mae = mean_absolute_error(y_credit_test, y_pred_credit)
print(f"Credit Score MAE: {mae:.2f}")

# Ensure 10% tolerance
tolerance = 0.10
errors = abs(y_pred_credit - y_credit_test)
within_tolerance = (errors <= y_credit_test * tolerance).mean()
print(f"Within 10% tolerance: {within_tolerance*100:.2f}%")

# Fraud Detection Model
fraud_model = RandomForestClassifier(n_estimators=100, random_state=42)
fraud_model.fit(X_train, y_fraud_train)

y_pred_fraud = fraud_model.predict(X_test)
acc = accuracy_score(y_fraud_test, y_pred_fraud)
print(f"Fraud Detection Accuracy: {acc*100:.2f}%")

# Save models
joblib.dump(credit_model, "credit_model.pkl")
joblib.dump(fraud_model, "fraud_model.pkl")
print("Models saved!")
