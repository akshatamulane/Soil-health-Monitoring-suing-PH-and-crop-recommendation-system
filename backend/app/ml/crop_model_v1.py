import joblib
import os

# Load trained model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "crop_model_v1.joblib")
model = joblib.load(MODEL_PATH)

# Crop recommendation function
def crop_recommendation(N, P, K, ph, temperature, humidity, rainfall):
    data = [[N, P, K, temperature, humidity, ph, rainfall]]
    prediction = model.predict(data)
    return prediction[0]
