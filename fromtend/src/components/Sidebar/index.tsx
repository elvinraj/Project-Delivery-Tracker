import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
// import ing from '../../assets/images/tracker.png'
import DashboardIcon from "@mui/icons-material/Dashboard";
import FolderIcon from "@mui/icons-material/Folder";
import TaskIcon from "@mui/icons-material/Task";
import GroupIcon from "@mui/icons-material/Group";
// import AssessmentIcon from "@mui/icons-material/Assessment";
// import SettingsIcon from "@mui/icons-material/Settings";
import Stack from "@mui/material/Stack";
import { Link, useLocation } from "react-router-dom";
// import AccessAlarmOutlinedIcon from "@mui/icons-material/AccessAlarmOutlined";
import projectLogo from "../../assets/images/tracker.png";
const drawerWidth = 240;

interface MenuItem {
  text: string;
  icon: any;
  path: string;
}

const menuItems: MenuItem[] = [
  {
    text: "Dashboard",
    icon: <DashboardIcon />,
    path: "/",
  },
  {
    text: "Projects",
    icon: <FolderIcon />,
    path: "/projects",
  },
  {
    text: "Project Detail",
    icon: <TaskIcon />,
    path: "/projectdetail",
  },
  {
    text: "Risk Register",
    icon: <GroupIcon />,
    path: "/riskregister",
  },
  {
    text: "Basic",
    icon: <GroupIcon />,
    path: "/basic",
  },
  //   {
  //     text: "Reports",
  //     icon: <AssessmentIcon />,
  //     path: "/reports",
  //   },
  //   {
  //     text: "Settings",
  //     icon: <SettingsIcon />,
  //     path: "/settings",
  //   },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        mt: 3,
        width: drawerWidth,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          backgroundColor: "#0f172a",
          // backgroundColor: "blue",
          color: "white",
        },
      }}
    >
      <Stack spacing={2} sx={{ pt: 2, pl: 2 }}>
        {/* <Box component={RouterLink} href={paths.home} sx={{ display: "inline-flex" }}> */}
        {/* <Box sx={{ display: "inline-flex" }}> */}
        {/* <Logo color="light" height={32} width={122} /> */}
        {/* <Typography sx={{ color: "white" }}>LO</Typography> */}
        {/* </Box> */}
        {/* <Box
          component="img"
          src="../../assets/images/hero.png"
          alt="Logo"
          sx={{
            width: 200,
            height: "auto",
            borderRadius: 2,
          }}
        /> */}
        <Box sx={{ display: "inline-flex" }}>
          <Box sx={{ mt: 0, paddingRight: 1 }}>
            {/* <AccessAlarmOutlinedIcon /> */}
            <Box
              component="img"
              src={projectLogo}
              alt="Logo"
              sx={{
                width: 26,
                height: "auto",
                borderRadius: 2,
              }}
            />
          </Box>
          <Typography sx={{ color: "white", fontWeight: 1000 }}>
            IntelligenAI
          </Typography>
        </Box>
        {/* <Typography sx={{ color: "white", fontWeight: 600 }}>
          Project Delivery Tracker
        </Typography> */}
        <Box
          sx={{
            alignItems: "center",
            backgroundColor: "var(--mui-palette-neutral-950)",
            border: "1px solid var(--mui-palette-neutral-700)",
            borderRadius: "12px",
            cursor: "pointer",
            display: "flex",
            // p: "4px 12px",
          }}
        >
          {/* <Box sx={{ flex: "1 1 auto" }}>
            <Typography color="var(--mui-palette-neutral-400)" variant="body2">
              Workspace
            </Typography>
            <Typography color="inherit" variant="subtitle1">
              Elvin
            </Typography>
          </Box> */}
          {/* <CaretUpDownIcon /> */}
          {/* <AccessAlarmOutlinedIcon /> */}
        </Box>
      </Stack>
      <Divider sx={{ borderColor: "var(--mui-palette-neutral-700)" }} />
      {/* sidebar margin Top */}
      <List sx={{ mt: 0 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              mx: 1,
              borderRadius: 2,

              "&.Mui-selected": {
                backgroundColor: "#1976d2",
              },

              "&:hover": {
                backgroundColor: "#334155",
              },
            }}
          >
            <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
