import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import NetworkOptimization from "./pages/NetworkOptimization";
import Header from "./components/Header";
import { Box } from "@mui/material";

function App() {
  const [currentPage, setCurrentPage] = useState("network-optimization"); // Set NetworkOptimization as default

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "network-optimization":
        return <NetworkOptimization onNavigate={setCurrentPage} />;
      default:
        return <NetworkOptimization onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
    </Box>
  );
}

export default App;

