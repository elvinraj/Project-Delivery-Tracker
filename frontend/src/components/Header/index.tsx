import {
  AppBar,
  Box,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  InputBase,
  Avatar,
  Tooltip,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

const drawerWidth = 240;

interface Props {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: Props) {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        backgroundColor: "#ffffff",
        color: "#0f172a",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* ================= LEFT ================= */}
        <Stack direction="row" alignItems="center" spacing={2}>
          {/* 🔥 MOBILE MENU BUTTON */}
          <IconButton onClick={onMenuClick} sx={{ display: { sm: "none" } }}>
            <MenuIcon />
          </IconButton>

          {/* 🔥 TITLE */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#1e293b",
              letterSpacing: 0.5,
            }}
          >
            Project Tracker
          </Typography>
        </Stack>

        {/* ================= CENTER (SEARCH) ================= */}
        {/* <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            backgroundColor: "#f1f5f9",
            px: 2,
            py: 0.5,
            borderRadius: "8px",
            width: "40%",
            transition: "all 0.3s ease",

            "&:focus-within": {
              backgroundColor: "#e2e8f0",
            },
          }}
        >
          <SearchIcon sx={{ mr: 1, color: "#64748b" }} />
          <InputBase
            placeholder="Search projects, deliverables..."
            sx={{ flex: 1, fontSize: 14 }}
          />
        </Box> */}

        {/* ================= RIGHT ================= */}
        <Stack direction="row" alignItems="center" spacing={2}>
          {/* 🔔 NOTIFICATIONS */}
          <Tooltip title="Notifications">
            <IconButton>
              <Badge badgeContent={3} color="error">
                <NotificationsNoneIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* 👤 USER */}
          <Tooltip title="Profile">
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: "#3b82f6",
                fontSize: 14,
              }}
            >
              E
            </Avatar>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
