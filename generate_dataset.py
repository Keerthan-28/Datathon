# generate_dataset.py
import pandas as pd
import numpy as np

np.random.seed(42)

n_samples = 1000

txn_count = np.random.randint(10, 200, n_samples)
avg_txn_amount = np.random.randint(100, 10000, n_samples)
days_active = np.random.randint(10, 365, n_samples)

# Credit score roughly depends on activity + transaction history
credit_score = 600 + txn_count * 0.5 + avg_txn_amount * 0.01 + np.random.normal(0, 25, n_samples)
credit_score = np.clip(credit_score, 300, 850)  # ensure realistic bounds

# Fraud label: random pattern (simulate)
fraud_label = np.random.choice([0, 1], size=n_samples, p=[0.85, 0.15])

df = pd.DataFrame({
    'txn_count': txn_count,
    'avg_txn_amount': avg_txn_amount,
    'days_active': days_active,
    'credit_score': credit_score.astype(int),
    'fraud_label': fraud_label
})

df.to_csv('synthetic_finance_data.csv', index=False)
print("Dataset saved as synthetic_finance_data.csv")
