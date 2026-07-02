import * as React from "react";
import { Tabs, Tab, Typography, Box, Paper } from "@mui/material";
import { useQuery } from "@apollo/client/react";
import { GET_PROJECTS } from "../../graphQL/projectQueries";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      sx={{
        height: "100%",
        overflow: "auto",
      }}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </Box>
  );
}

export default function CustomTab() {
  /* =========================
     🔥 PERSIST TAB STATE
  ========================= */
  const [value, setValue] = React.useState(() => {
    const saved = localStorage.getItem("activeProjectTab");
    return saved ? Number(saved) : 0;
  });

  const { loading, error, data } = useQuery<any>(GET_PROJECTS);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    localStorage.setItem("activeProjectTab", newValue.toString());
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading projects</p>;

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* =========================
          🔥 LEFT TABS PANEL
      ========================= */}
      <Paper
        elevation={3}
        sx={{
          minWidth: 260,
          background: "#0f172a",
          color: "white",
          borderRight: "1px solid #1e293b",
        }}
      >
        <Tabs
          orientation="vertical"
          value={value}
          onChange={handleChange}
          variant="scrollable"
          sx={{
            "& .MuiTabs-indicator": {
              display: "none",
            },
          }}
        >
          {data?.projects.map((item: any, index: number) => {
            const isActive = value === index;

            return (
              <Tab
                key={item.id}
                label={item.name}
                value={index}
                sx={{
                  alignItems: "flex-start",
                  textAlign: "left",
                  px: 2,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: 14,
                  color: "#cbd5e1",
                  transition: "all 0.25s ease",

                  /* 🔥 ACTIVE TAB */
                  ...(isActive && {
                    background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
                    color: "#fff",
                    borderRadius: "8px",
                    margin: "4px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }),

                  "&:hover": {
                    backgroundColor: "#1e293b",
                    transform: "translateX(4px)",
                  },
                }}
              />
            );
          })}
        </Tabs>
      </Paper>

      {/* =========================
          🔥 RIGHT CONTENT PANEL
      ========================= */}
      <Box
        sx={{
          flex: 1,
          background: "#f8fafc",
          overflow: "hidden",
        }}
      >
        {data?.projects.map((item: any, index: number) => (
          <TabPanel key={item.id} value={value} index={index}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              {item.name}
            </Typography>

            <Typography color="text.secondary">
              Project ID: {item.id}
            </Typography>

            {/* 🔥 PLACE YOUR BOARD HERE */}
            {/* <CustomBoard project={item} /> */}
          </TabPanel>
        ))}
      </Box>
    </Box>
  );
}
