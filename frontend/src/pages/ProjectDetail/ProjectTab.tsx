import { Tabs, Tab, Box } from "@mui/material";
import { useEffect } from "react";
import type { Project } from "./types";

interface Props {
  projects: Project[];
  selectedProjectId: string;
  onSelect: (project: Project) => void;
}

const ProjectTabs: React.FC<Props> = ({
  projects,
  selectedProjectId,
  onSelect,
}) => {
  /* =========================
     🔥 LOAD FROM LOCAL STORAGE
  ========================= */
  useEffect(() => {
    const savedId = localStorage.getItem("selectedProjectId");

    if (savedId && projects.length > 0) {
      const found = projects.find((p) => p.id === savedId);
      if (found) {
        onSelect(found);
      }
    }
  }, [projects]);

  /* =========================
     🔥 HANDLE TAB CHANGE
  ========================= */
  const handleChange = (_: any, newValue: string) => {
    const selected = projects.find((p) => p.id === newValue);

    if (selected) {
      onSelect(selected);
      localStorage.setItem("selectedProjectId", selected.id); // ✅ persist
    }
  };

  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        background: "#0f172a",
        borderRight: "1px solid #1e293b",
        display: "flex",
        flexDirection: "column",
        mt: -2,
      }}
    >
      <Tabs
        orientation="vertical"
        value={selectedProjectId}
        onChange={handleChange}
        variant="scrollable"
        sx={{
          mt: 2,
          "& .MuiTabs-indicator": {
            display: "none",
          },

          "& .MuiTab-root": {
            alignItems: "flex-start",
            justifyContent: "flex-start",
            textTransform: "none",
            fontWeight: 500,
            fontSize: 14,
            color: "#cbd5e1",
            px: 2,
            py: 1.5,
            margin: "4px 8px",
            borderRadius: "8px",
            transition: "all 0.25s ease",
          },

          /* 🔥 ACTIVE TAB */
          "& .Mui-selected": {
            background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
            color: "#fff !important",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
          },

          /* 🔥 HOVER EFFECT */
          "& .MuiTab-root:hover": {
            backgroundColor: "#1e293b",
            transform: "translateX(4px)",
          },
        }}
      >
        {projects.map((project) => (
          <Tab key={project.id} label={project.name} value={project.id} />
        ))}
      </Tabs>
    </Box>
  );
};

export default ProjectTabs;
