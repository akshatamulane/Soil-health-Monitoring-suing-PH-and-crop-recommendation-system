import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/readings">Readings</Link>
      <Link to="/history">History</Link>
      <Link to="/recommendations">Recommendations</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
}



