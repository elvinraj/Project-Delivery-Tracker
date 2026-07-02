import React, { useState, useEffect } from "react";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  AppBar,
  Toolbar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FolderIcon from "@mui/icons-material/Folder";
import TaskIcon from "@mui/icons-material/Task";
import GroupIcon from "@mui/icons-material/Group";

import Stack from "@mui/material/Stack";
import { Link, useLocation } from "react-router-dom";
import projectLogo from "../../assets/images/tracker.png";

const drawerWidth = 250;

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
  { text: "Projects", icon: <FolderIcon />, path: "/projects" },
  { text: "Project Detail", icon: <TaskIcon />, path: "/projectdetails" },
  { text: "Risk Register", icon: <GroupIcon />, path: "/riskregister" },
];

export default function Sidebar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  /* =========================
     🔥 PERSIST ACTIVE MENU
  ========================= */
  const [activePath, setActivePath] = useState(
    localStorage.getItem("activeMenu") || location.pathname,
  );

  useEffect(() => {
    localStorage.setItem("activeMenu", activePath);
  }, [activePath]);

  const handleToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSelect = (path: string) => {
    setActivePath(path);
    setMobileOpen(false);
  };

  /* =========================
     🔥 DRAWER CONTENT
  ========================= */
  const drawerContent = (
    <>
      <Stack spacing={2} sx={{ pt: 1.7, px: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box sx={{ pr: 1 }}>
            <Box
              component="img"
              src={projectLogo}
              alt="Logo"
              sx={{ width: 30 }}
            />
          </Box>
          <Typography
            sx={{
              color: "white",
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            IntelligenAI
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ borderColor: "#334155", my: 2 }} />

      <List sx={{ px: 1 }}>
        {menuItems.map((item) => {
          const isActive = activePath === item.path;

          return (
            <ListItemButton
              key={item.text}
              component={Link}
              to={item.path}
              onClick={() => handleSelect(item.path)}
              sx={{
                mb: 1,
                borderRadius: 2,
                color: "#cbd5e1",
                transition: "all 0.25s ease",

                /* 🔥 ACTIVE STYLE */
                ...(isActive && {
                  background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
                  color: "#fff",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                }),

                "&:hover": {
                  backgroundColor: "#1e293b",
                  transform: "translateX(4px)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? "#fff" : "#94a3b8",
                  minWidth: 36,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </>
  );

  return (
    <>
      {/* =========================
          🔥 MOBILE APPBAR
      ========================= */}
      <AppBar
        position="fixed"
        sx={{
          display: { sm: "none" },
          background: "linear-gradient(90deg, #0f172a, #1e293b)",
        }}
      >
        <Toolbar>
          <IconButton color="inherit" onClick={handleToggle}>
            <MenuIcon />
          </IconButton>

          <Typography sx={{ ml: 2, fontWeight: 600 }}>IntelligenAI</Typography>
        </Toolbar>
      </AppBar>

      {/* =========================
          🔥 MOBILE DRAWER
      ========================= */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            background: "#0f172a",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* =========================
          🔥 DESKTOP DRAWER
      ========================= */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", sm: "block" },
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            background: "#0f172a",
            borderRight: "1px solid #1e293b",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
