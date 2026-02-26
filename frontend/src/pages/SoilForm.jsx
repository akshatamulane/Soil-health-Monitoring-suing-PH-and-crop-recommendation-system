import { useState, useEffect } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const SoilForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  // 🌍 Auto Temperature from location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const data = await response.json();

      setFormData((prev) => ({
        ...prev,
        temperature: data.current_weather.temperature,
      }));
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await axios.post("/predict/", {
      user_id: user.id,
      ...formData,
    });

    navigate("/recommendations", {
      state: {
        crops: response.data.recommended_crops,
      },
    });
  };

  return (
    <div>
      <h2>Enter Soil Details</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type="number"
            name={key}
            placeholder={key}
            value={formData[key]}
            onChange={handleChange}
            required
          />
        ))}
        <button type="submit">Get Recommendation</button>
      </form>
    </div>
  );
};

export default SoilForm;