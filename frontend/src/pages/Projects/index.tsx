// import React from "react";
import ProjectsTable from "../../components/Table";
// import EditSquareIcon from "@mui/icons-material/EditSquare";
import DriveFileRenameOutlineOutlinedIcon from "@mui/icons-material/DriveFileRenameOutlineOutlined";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
// import DeleteIcon from "@mui/icons-material/Delete";
import CustomButton from "../../components/customButton/index";
import { Box } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import "./style.scss";
import CustomModal from "../../components/CustomModal";
const projects = [
  {
    id: "1",
    name: "E-Commerce Platform",
    CustomerName: "Ben",
    description: "Mern",
    startDate: "01-07-2026",
    dueDate: "01-08-2026",
    edit: (
      <>
        <IconButton
          sx={{
            color: "primary.main",
            backgroundColor: "rgba(211, 47, 47, 0.08)",
            transition: "all 0.2s ease",
            // bgcolor: "#e5e4e7",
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
      </>
    ),
    delete: (
      <IconButton
        aria-label="Delete"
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
    ),
  },
  {
    id: "2",
    name: "Banking App",
    CustomerName: "Michel",
    description: "dev",
    startDate: "01-07-2026",
    dueDate: "01-08-2026",
    edit: (
      <>
        <IconButton
          sx={{
            color: "primary.main",
            backgroundColor: "rgba(211, 47, 47, 0.08)",
            transition: "all 0.2s ease",
            // bgcolor: "#e5e4e7",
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
      </>
    ),
    delete: (
      <IconButton
        aria-label="Delete"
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
    ),
  },
  {
    id: "2",
    name: "WEather App",
    CustomerName: "Jordan",
    description: "Chat",
    startDate: "01-08-2026",
    dueDate: "01-07-2026",
    edit: (
      <>
        <IconButton
          sx={{
            color: "primary.main",
            backgroundColor: "rgba(211, 47, 47, 0.08)",
            transition: "all 0.2s ease",
            // bgcolor: "#e5e4e7",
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
      </>
    ),
    delete: (
      <IconButton
        aria-label="Delete"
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
    ),
  },
];

const tableHead = [
  "Project",
  "Customer Name",
  "Description",
  "Start Date",
  "Due Date",
  "Edit",
  "Delete",
];
const ProjectList = () => {
  return (
    <div>
      <CustomButton
        onClick={() => console.log("create Project")}
        btnContainerClassName="btnContainerClassName"
        name="Create Project"
        btnClassName="btnClassName"
      />
      <ProjectsTable
        projects={projects}
        tableHeading={tableHead}
        classNameTr={"classNameTr"}
      />
      ;
      <CustomModal />
    </div>
  );
};

export default ProjectList;
