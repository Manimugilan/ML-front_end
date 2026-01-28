import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <Topbar />
        <Box sx={{ p: 3, bgcolor: "#f4f6f8", minHeight: "100vh" }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
