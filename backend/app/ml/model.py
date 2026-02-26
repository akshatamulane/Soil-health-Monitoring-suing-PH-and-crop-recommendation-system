import joblib
import os

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "..", "models", "crop_model_v1.joblib"
)

try:
    model = joblib.load(MODEL_PATH)
    print("✅ ML model loaded successfully")
except Exception as e:
    print("❌ Failed to load ML model:", e)
    model = None
