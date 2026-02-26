import { useEffect, useState } from "react";
import axios from "../api/axios";

const History = () => {
  const [history, setHistory] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchHistory = async () => {
      const response = await axios.get(`/recommendations/${user.id}`);
      setHistory(response.data);
    };

    fetchHistory();
  }, []);

  return (
    <div>
      <h2>Recommendation History 📊</h2>

      {history.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p><strong>Crop:</strong> {item.crop}</p>
          <p><strong>Date:</strong> {new Date(item.created_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default History;