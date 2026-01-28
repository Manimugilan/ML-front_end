import React from "react";

const ComplianceBadge = ({ compliant }) => {
  return (
    <span
      style={{
        padding: "5px 10px",
        background: compliant ? "green" : "red",
        color: "white",
        borderRadius: "5px"
      }}
    >
      {compliant ? "CMS Compliant" : "Not Compliant"}
    </span>
  );
};

export default ComplianceBadge;
