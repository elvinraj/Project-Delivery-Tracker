import * as React from "react";
import {
  Box,
  Chip,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

type Project = {
  id: string;
  name: string;
  progress: number;
  openRisks: number;
  currentStage: string;
  overdueDeliverables?: number;
  CustomerName?: string;
  classNameTr?: string;
};

type Props = {
  tableHeading: any;
  // projects: Project[];
  projects: any;
  classNameTr: string;
};

const getProgressColor = (value: number): "success" | "warning" | "error" => {
  if (value < 50) return "error";
  if (value < 80) return "warning";
  return "success";
};

const ProjectsTable: React.FC<Props> = ({
  tableHeading,
  projects,
  classNameTr,
}) => {
  const getStatus = (project: Project) => {
    const isAtRisk =
      (project.openRisks ?? 0) > 0 || (project.overdueDeliverables ?? 0) > 0;

    return isAtRisk ? "At Risk" : "Healthy";
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table>
        <TableHead>
          {/* <TableRow sx={{ backgroundColor: "rgba(211, 47, 47, 0.08)" }}> */}
          <TableRow className={classNameTr}>
            {tableHeading.map((item: any, e: any) => {
              return (
                <TableCell>
                  <strong>{item}</strong>
                </TableCell>
              );
            })}
            {/* //Project  Headings */}
            {/* <TableCell>
              <strong>Project</strong>
            </TableCell>
            <TableCell>
              <strong>Progress</strong>
            </TableCell>
            <TableCell>
              <strong>Open Risks</strong>
            </TableCell>
            <TableCell>
              <strong>Current Stage</strong>
            </TableCell>
            <TableCell>
              <strong>Status</strong>
            </TableCell> */}
          </TableRow>
        </TableHead>

        <TableBody>
          {projects.map((project: any) => {
            const status = getStatus(project);
            const isAtRisk = status === "At Risk";

            return (
              <TableRow
                key={project.id}
                sx={{
                  backgroundColor: isAtRisk ? "#fdecea" : "inherit",
                }}
              >
                {/* Project Name */}
                <TableCell>
                  <Typography sx={{ fontWeight: 500 }}>
                    {project.name}
                    {/* {project.name} */}
                  </Typography>
                </TableCell>

                {/* Progress */}
                <TableCell>
                  {project.progress && (
                    <LinearProgress
                      variant="determinate"
                      value={project.progress || project.CustomerName}
                      color={getProgressColor(
                        project.progress || project.CustomerName,
                      )}
                    />
                  )}
                  <Box sx={{ width: "100%" }}>
                    <Typography variant="caption">
                      {project.progress || project.CustomerName}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Open Risks */}
                <TableCell>
                  {project.openRisks ? (
                    <Chip
                      label={project.openRisks}
                      color={project.openRisks > 0 ? "error" : "success"}
                      size="small"
                    />
                  ) : (
                    <Typography variant="caption">
                      {project.description}
                    </Typography>
                  )}
                </TableCell>

                {/* Current Stage */}
                <TableCell>
                  <Typography variant="caption">
                    {project.currentStage || project.startDate}
                  </Typography>
                </TableCell>

                {/* Status */}

                <TableCell>
                  {!project.dueDate ? (
                    <Chip
                      label={status}
                      color={isAtRisk ? "error" : "success"}
                    />
                  ) : (
                    <Typography variant="caption">{project.dueDate}</Typography>
                  )}
                </TableCell>
                <TableCell>
                  {project.edit && (
                    <Typography variant="caption">{project.edit}</Typography>
                  )}
                </TableCell>
                <TableCell>
                  {project.delete && (
                    <Typography variant="caption">{project.delete}</Typography>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProjectsTable;
