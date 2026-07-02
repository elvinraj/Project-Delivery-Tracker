// import React from "react";
import {
  GET_PROJECTS,
  CREATE_PROJECT,
  UPDATE_PROJECT,
  DELETE_PROJECT,
} from "../../graphQL/projectQueries";
import ProjectsTable from "../../components/Table";

import CustomButton from "../../components/customButton/index";

import "./style.scss";
import CustomModal from "../../components/CustomModal";
import { useQuery, useMutation } from "@apollo/client/react";
import { useState } from "react";

import AddProject from "../../components/AddProject";
import { Box, Button, CircularProgress } from "@mui/material";

type ProjectResponse = any;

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
  const [openModal, setOpenModal] = useState(false);
  const [modalType, setModalType] = useState<
    "CREATE" | "EDIT" | "DELETE" | null
  >(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const { loading, error, data, refetch } =
    useQuery<ProjectResponse>(GET_PROJECTS);

  const [createProject] = useMutation(CREATE_PROJECT);
  const [updateProject] = useMutation(UPDATE_PROJECT);
  const [deleteProject] = useMutation(DELETE_PROJECT);
  if (loading) {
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
  }
  if (error) {
    return <p>Error...</p>;
  }

  const projects = data?.projects;
  const handleCreate = () => {
    setModalType("CREATE");
    setSelectedProject(null);
    setOpenModal(true);
  };

  const handleEdit = (project: any) => {
    setModalType("EDIT");
    setSelectedProject(project);
    setOpenModal(true);
  };

  const handleDelete = (project: any) => {
    setModalType("DELETE");
    setSelectedProject(project);
    setOpenModal(true);
  };

  const handleClose = () => {
    setOpenModal(false);
    setModalType(null);
  };

  const handleCreateProject = async (formData: any) => {
    await createProject({
      variables: {
        name: formData.name,
        customerName: formData.customerName,
        description: formData.description,
        startDate: formData.startDate,
        dueDate: formData.dueDate,
      },
    });

    refetch(); // refresh table
    handleClose(); // close modal
  };
  const handleUpdateProject = async (formData: any) => {
    try {
      await updateProject({
        variables: {
          id: selectedProject.id,
          name: formData.name,
          customerName: formData.customerName,
          description: formData.description,
          startDate: formData.startDate,
          dueDate: formData.dueDate,
        },
      });

      refetch();
      handleClose();
    } catch (err) {
      console.error("Update error", err);
    }
  };
  const handleDeleteProject = async () => {
    try {
      await deleteProject({
        variables: {
          id: selectedProject.id,
        },
      });

      refetch();

      handleClose();
    } catch (err) {
      console.error("Delete error", err);
    }
  };
  return (
    <div>
      <CustomButton
        onClick={handleCreate}
        btnContainerClassName="btnContainerClassName"
        name="Create Project"
        btnClassName="btnClassName"
      />
      <ProjectsTable
        projects={projects}
        tableHeading={tableHead}
        classNameTr={"classNameTr"}
        showIcon={true}
        onEdit={handleEdit}
        onDelete={handleDelete}
        showCustomer={true}
      />
      ;
      <CustomModal open={openModal} onClose={handleClose}>
        {modalType === "CREATE" && (
          <AddProject onClose={handleClose} onSubmit={handleCreateProject} />
        )}

        {modalType === "EDIT" && (
          <AddProject
            onClose={handleClose}
            onSubmit={handleUpdateProject}
            initialData={selectedProject}
          />
        )}

        {modalType === "DELETE" && (
          <>
            <h3>Delete Project</h3>
            <p>
              Are you sure you want to delete <b>{selectedProject?.name}</b>?
            </p>

            <Button
              variant="outlined"
              onClick={handleClose}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                borderColor: "#cbd5e1",
                color: "#475569",
                "&:hover": {
                  backgroundColor: "#f1f5f9",
                },
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteProject}
              sx={{
                textTransform: "none",

                borderRadius: "8px",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(239,68,68,0.3)",
                "&:hover": {
                  transform: "translateY(-1px)",
                  boxShadow: "0 6px 18px rgba(239,68,68,0.4)",
                },
              }}
            >
              Delete
            </Button>
          </>
        )}
      </CustomModal>
    </div>
  );
};

export default ProjectList;
