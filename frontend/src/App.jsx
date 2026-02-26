import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SoilForm from "./pages/SoilForm";
import Recommendations from "./pages/Recommendations";
import History from "./pages/History";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/soil" element={<SoilForm />} />
      <Route path="/recommendation" element={<Recommendations />} />
      <Route path="/history" element={<History />} />
    </Routes>
  );
}

export default App;





