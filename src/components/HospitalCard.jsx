import React from "react";
import ComplianceBadge from "./ComplianceBadge";

const HospitalCard = ({ hospital }) => {
  return (
    <div className="hospital-card">
      <h3>{hospital.name}</h3>
      <p>{hospital.address}</p>
      <p>Rating: ⭐ {hospital.rating}</p>
      <p>Travel Time: {hospital.travelTime} mins</p>
      <ComplianceBadge compliant={hospital.cmsCompliant} />
    </div>
  );
};

export default HospitalCard;
