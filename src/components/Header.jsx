import React from "react";
import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import OptimizeIcon from "@mui/icons-material/AutoAwesome";

const Header = ({ onNavigate, currentPage }) => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
      <Toolbar>
        <Container maxWidth="lg" disableGutters sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", flex: 1 }}>
            Healthcare Provider Network Optimization
          </Typography>
          
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              color="inherit"
              startIcon={<DashboardIcon />}
              onClick={() => onNavigate("dashboard")}
              sx={{
                bgcolor: currentPage === "dashboard" ? "rgba(255,255,255,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.3)" }
              }}
            >
              Dashboard
            </Button>
            <Button
              color="inherit"
              startIcon={<OptimizeIcon />}
              onClick={() => onNavigate("network-optimization")}
              sx={{
                bgcolor: currentPage === "network-optimization" ? "rgba(255,255,255,0.2)" : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.3)" }
              }}
            >
              Network Optimization
            </Button>
          </Box>
        </Container>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

