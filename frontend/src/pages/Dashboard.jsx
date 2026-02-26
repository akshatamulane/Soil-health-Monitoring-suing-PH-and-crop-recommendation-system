// frontend/src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { getToken, getJSON } from "../api";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [readings, setReadings] = useState([]);
  const [recs, setRecs] = useState([]);
  const [latestRec, setLatestRec] = useState("");
  const nav = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (!token) return;

    async function fetchData() {
      const r = await getJSON("/readings", token);
      setReadings(Array.isArray(r) ? r : []);
      const re = await getJSON("/recommendations", token);
      setRecs(Array.isArray(re) ? re : []);
      if (re?.recommended_crop) setLatestRec(re.recommended_crop);
    }

    fetchData();

    // Poll every 5 seconds for latest readings & recommendation
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [token]);

  function logout() {
    localStorage.removeItem("token");
    nav("/login");
  }

  // Chart: show last 10 readings with ph & moisture
  const chartData = readings.slice(-10).map(r => ({
    timestamp: new Date(r.timestamp).toLocaleString(),
    ph: r.ph,
    
  }));

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div>
          <button onClick={() => nav("/readings")} className="mr-2 bg-blue-600 text-white px-3 py-1 rounded">
            Add Soil
          </button>
          <button onClick={logout} className="bg-red-600 text-white px-3 py-1 rounded">
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Latest Recommendation</h2>
          {latestRec ? (
            <div className="text-lg text-green-700 font-medium">{latestRec}</div>
          ) : (
            <p>No recommendations yet</p>
          )}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Last Readings</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <XAxis dataKey="timestamp" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="ph" stroke="#8884d8" />
              
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Recent Recommendations</h3>
        {recs.slice(-5).reverse().map(r => (
          <div key={r.id || Math.random()} className="border-b py-2">
            <div>
              <strong>{r.recommended?.[0]?.crop || "—"}</strong> — {new Date(r.created_at || Date.now()).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">{JSON.stringify(r.recommended)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

