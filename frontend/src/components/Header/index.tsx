// components/Header.tsx

import {
  AppBar,
  // Box,
  IconButton,
  ListItemIcon,
  Stack,
  Toolbar,
  Tooltip,
  // Typography,
} from "@mui/material";
// import MagnifyingGlassIcon from "@mui/icons-material/MagnifyingGlassIcon";
// import SearchIcon from "@mui/icons-material/Search";
const drawerWidth = 240;

export default function Header() {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        // width: "100%",
        ml: `${drawerWidth}px`,
        backgroundColor: "#fafcff",
      }}
    >
      <Toolbar>
        {/* <Box
          component="img"
          src="../../assets/images/tracker.png"
          alt="Logo"
          sx={{
            width: 20,
            height: "auto",
            borderRadius: 2,
          }}
        /> */}
        {/* <Typography
          variant="h6"
          sx={{ color: "black", fontFamily: "sans-serif", fontWeight: 1000 }}
        >
          Project Delivery Tracker
        </Typography> */}
        <Stack sx={{ alignItems: "center" }} direction="row" spacing={2}>
          <IconButton
            // onClick={(): void => {
            //   setOpenNav(true);
            // }}
            sx={{ display: { lg: "none" } }}
          >
            <ListItemIcon />
          </IconButton>
          <Tooltip title="Search">
            <IconButton>{/* <SearchIcon /> */}</IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
