import KanbanBoard from "./KanbanBoard";
import type { Project } from "./types";
import ProjectTabs from "./ProjectTab";
import { useState, useEffect } from "react";
import { Box, CircularProgress } from "@mui/material";

import { useQuery } from "@apollo/client/react";
import { GET_PROJECTS } from "../../graphQL/projectQueries";

const ProjectDetails = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // ✅ Set first project when data loads
  const { data, loading, error } = useQuery(GET_PROJECTS);

  useEffect(() => {
    if (data?.projects?.length > 0 && !selectedProject) {
      setSelectedProject(data.projects[0]);
    }
  }, [data, selectedProject]);

  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh", // 🔥 full screen height
        }}
      >
        <CircularProgress />
      </Box>
    );
  if (error) return <p>Error loading projects</p>;

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* 🔥 TOP TABS */}
      <ProjectTabs
        projects={data.projects}
        selectedProjectId={selectedProject?.id || ""}
        onSelect={setSelectedProject}
      />
      {/* 🔥 KANBAN BOARD */}
      <Box sx={{ flexGrow: 1, overflow: "hidden" }}>
        {selectedProject?.stages && (
          <KanbanBoard project={selectedProject} key={selectedProject?.id} />
        )}
      </Box>
    </Box>
  );
};

export default ProjectDetails;
