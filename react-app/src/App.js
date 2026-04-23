import React, { useEffect, useState } from "react";

function App() {
  const [properties, setProperties] = useState([]);

  // Fetch data from a PHP API
  useEffect(() => {
    fetch("http://localhost/data.php") // Replace with your API URL
      .then((response) => response.json())
      .then((data) => setProperties(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <h1>Property Listings</h1>
      <div className="property-list">
        {properties.length > 0 ? (
          properties.map((property) => (
            <div key={property.id} className="property-card">
              <h2>{property.name}</h2>
              <img
                src={`img/properties/${property.id}/image1.jpg`} // Replace with the correct image path
                alt={property.name}
              />
            </div>
          ))
        ) : (
          <p>Loading properties...</p>
        )}
      </div>
    </div>
  );
}

export default App;