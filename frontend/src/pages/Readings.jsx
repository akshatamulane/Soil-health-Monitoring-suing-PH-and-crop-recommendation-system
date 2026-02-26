// frontend/src/pages/Readings.jsx
import { useState } from "react";
import { saveReading, getRecommendation } from "../api";  // ✅ fixed import

export default function Readings() {
  const [form, setForm] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [message, setMessage] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setRecommendation("");
    setLoading(true);

    // Validation: all fields must be filled
    for (const key in form) {
      if (!form[key]) {
        setMessage(`Please fill in the ${key} field ❌`);
        setLoading(false);
        return;
      }
    }

    try {
      // Save the reading
      await saveReading(form);
      setMessage("Reading saved successfully ✅");

      // Fetch the recommendation
      const res = await getRecommendation();  // ✅ fixed call
      setRecommendation(res.recommended_crop);
    } catch (err) {
      console.error(err);
      setMessage("Failed to save reading or fetch recommendation ❌");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-green-700">
        🌡️ Enter Sensor Readings
      </h2>

      {message && (
        <p
          className={`mb-4 p-2 rounded ${
            message.includes("✅") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3 bg-white p-6 rounded shadow">
        {[
          { name: "nitrogen", label: "Nitrogen (N)" },
          { name: "phosphorus", label: "Phosphorus (P)" },
          { name: "potassium", label: "Potassium (K)" },
          { name: "temperature", label: "Temperature (°C)" },
          { name: "humidity", label: "Humidity (%)" },
          { name: "ph", label: "pH Level" },
          { name: "rainfall", label: "Rainfall (mm)" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block font-medium mb-1">{field.label}</label>
            <input
              type="number"
              name={field.name}
              placeholder={field.label}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full border p-2 rounded focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-semibold ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Saving..." : "Save Reading"}
        </button>
      </form>

      {recommendation && (
        <div className="mt-6 p-4 rounded shadow bg-yellow-100 text-yellow-900 font-bold text-lg text-center">
          🌱 Recommended Crop: {recommendation}
        </div>
      )}
    </div>
  );
}
