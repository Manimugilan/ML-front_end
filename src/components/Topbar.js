import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Topbar() {
  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        <Typography variant="h6">
          Healthcare Provider Network Optimization
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
