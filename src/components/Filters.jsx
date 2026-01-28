import React, { useState } from "react";

const Filters = ({ onSearch }) => {
  const [zip, setZip] = useState("");
  const [emergency, setEmergency] = useState(false);

  const handleSubmit = () => {
    onSearch({ zip, emergency });
  };

  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Enter ZIP Code"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={emergency}
          onChange={() => setEmergency(!emergency)}
        />
        Emergency Services Required
      </label>

      <button onClick={handleSubmit}>Find Hospitals</button>
    </div>
  );
};

export default Filters;
