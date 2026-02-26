import joblib
import os

MODEL_PATH = os.path.join("app", "models", "crop_model_v1.joblib")
model = joblib.load(MODEL_PATH)


def predict_crop_from_reading(reading: dict):
    features = [[
        reading["nitrogen"],
        reading["phosphorus"],
        reading["potassium"],
        reading["temperature"],
        reading["humidity"],
        reading["ph"],
        reading["rainfall"],
    ]]

    return model.predict(features)[0]
