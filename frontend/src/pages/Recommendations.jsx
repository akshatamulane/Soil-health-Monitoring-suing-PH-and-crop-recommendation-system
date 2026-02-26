import { useLocation } from "react-router-dom";

const Recommendations = () => {
  const location = useLocation();
  const crops = location.state?.crops || [];

  return (
    <div>
      <h2>Recommended Crops 🌱</h2>

      {crops.length === 0 ? (
        <p>No recommendations found.</p>
      ) : (
        crops.map((crop, index) => (
          <div key={index} style={{ margin: "10px", padding: "10px", border: "1px solid green" }}>
            <h3>{crop}</h3>
          </div>
        ))
      )}
    </div>
  );
};

export default Recommendations;

