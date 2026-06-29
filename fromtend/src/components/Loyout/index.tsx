import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";

import Header from "../Header";
import Sidebar from "../Sidebar";

export default function Layout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          backgroundColor: "#f5f7fa",
        }}
      >
        <Header />

        <Box sx={{ mt: 10, maxWidth: "100%" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
