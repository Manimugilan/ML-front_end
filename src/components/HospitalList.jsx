import React from "react";
import HospitalCard from "./HospitalCard";

const HospitalList = ({ hospitals }) => {
  if (!hospitals.length) {
    return <p>No hospitals found.</p>;
  }

  return (
    <div className="hospital-list">
      {hospitals.map((hospital) => (
        <HospitalCard key={hospital.id} hospital={hospital} />
      ))}
    </div>
  );
};

export default HospitalList;
