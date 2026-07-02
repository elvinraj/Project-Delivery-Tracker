import * as React from "react";
import {
  Box,
  Chip,
  IconButton,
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
import DriveFileRenameOutlineOutlinedIcon from "@mui/icons-material/DriveFileRenameOutlineOutlined";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
type Project = {
  id: string;
  name: string;
  progress: number;
  openRisks: number;
  currentStage: string;
  overdueDeliverables?: number;

  customerName?: string;
  classNameTr?: string;
};

type Props = {
  tableHeading: any;
  // projects: Project[];
  projects: any;
  classNameTr: string;
  showIcon: boolean;
  onDelete: any;
  onEdit: any;
  showCustomer: boolean;
  showCurrentStage: boolean;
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
  showIcon,
  onEdit,
  onDelete,
  showCustomer,
  showCurrentStage,
  // setDisplayIcons,
}) => {
  const getStatus = (project: Project) => {
    const isAtRisk =
      (project.openRisks ?? 0) > 0 || (project.overdueDeliverables ?? 0) > 0;

    return isAtRisk ? "At Risk" : "Healthy";
  };

  // const [displayIcons, setDisplayIcons] = React.useState(true);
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

                {showCustomer ? (
                  <TableCell>
                    <Box sx={{ width: "100%" }}>
                      <Typography variant="caption">
                        {project.customerName}
                      </Typography>
                    </Box>
                  </TableCell>
                ) : (
                  <TableCell>
                    {project.progress < 0 ? (
                      ""
                    ) : (
                      <LinearProgress
                        variant="determinate"
                        value={project.progress}
                        color={getProgressColor(project.progress)}
                      />
                    )}
                    <Box sx={{ width: "100%" }}>
                      <Typography variant="caption">
                        {project.progress}
                      </Typography>
                    </Box>
                  </TableCell>
                )}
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

                {showCurrentStage ? (
                  <TableCell>
                    <Typography variant="caption">
                      {project.currentStage}
                    </Typography>
                  </TableCell>
                ) : (
                  <TableCell>
                    <Typography variant="caption">
                      {project.startDate}
                    </Typography>
                  </TableCell>
                )}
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
                {showIcon && (
                  <TableCell>
                    <IconButton
                      onClick={() => onEdit(project)}
                      sx={{
                        color: "primary.main",
                        backgroundColor: "rgba(211, 47, 47, 0.08)",
                        transition: "all 0.2s ease",
                        bgcolor: "#e5e4e7",
                        "&:hover": {
                          bgcolor: "primary.main",
                          color: "common.white",
                          transform: "scale(1.08)",
                          boxShadow: 2,
                        },
                      }}
                    >
                      <DriveFileRenameOutlineOutlinedIcon />
                    </IconButton>
                  </TableCell>
                )}

                {showIcon && (
                  <TableCell>
                    <IconButton
                      aria-label="Delete"
                      onClick={() => onDelete(project)}
                      sx={{
                        color: "error.main",
                        backgroundColor: "rgba(211, 47, 47, 0.08)",
                        transition: "all 0.2s ease-in-out",
                        "&:hover": {
                          backgroundColor: "error.main",
                          color: "common.white",
                          transform: "scale(1.08)",
                          boxShadow: 3,
                        },
                      }}
                    >
                      <DeleteForeverOutlinedIcon />
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProjectsTable;
