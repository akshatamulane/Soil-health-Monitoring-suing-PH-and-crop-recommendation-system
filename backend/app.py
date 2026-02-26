from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import requests
import os

app = Flask(__name__)
CORS(app)

# Load ML Model
model = pickle.load(open("model/crop_model.pkl", "rb"))

WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY"

# ===============================
# Weather API
# ===============================
@app.route("/weather")
def get_weather():
    lat = request.args.get("lat")
    lon = request.args.get("lon")

    url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={WEATHER_API_KEY}&units=metric"
    response = requests.get(url).json()

    return jsonify({
        "temperature": response["main"]["temp"],
        "humidity": response["main"]["humidity"]
    })

# ===============================
# Crop Prediction (Top 3)
# ===============================
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    input_data = np.array([[
        data["nitrogen"],
        data["phosphorus"],
        data["potassium"],
        data["temperature"],
        data["humidity"],
        data["ph"],
        data["rainfall"]
    ]])

    probabilities = model.predict_proba(input_data)[0]
    top3_indexes = probabilities.argsort()[-3:][::-1]

    top3_crops = [
        {
            "crop": model.classes_[i],
            "confidence": round(float(probabilities[i] * 100), 2)
        }
        for i in top3_indexes
    ]

    return jsonify({
        "top_3_crops": top3_crops
    })

if __name__ == "__main__":
    app.run(debug=True)