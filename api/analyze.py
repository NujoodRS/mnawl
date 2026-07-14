import joblib
import os

MODEL_PATH = os.path.join(
    os.path.dirname(os.path.dirname(__file__)),
    "mnwal_fraud_model.pkl"
)
model = joblib.load(MODEL_PATH)
