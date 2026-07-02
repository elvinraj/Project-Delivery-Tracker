import ProjectsTable from "../../components/Table";
import StatsCards from "../../components/StatsCards";
import { DASHBOARD_STATS } from "../../graphQL/dashboardQueries";
import { DASHBOARD_PROJECTS } from "../../graphQL/dashboardQueries";
import { useQuery } from "@apollo/client/react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { iconHide } from "../../features/counter/iconSlice";
import {
  decrement,
  increment,
  incrementByAmount,
} from "../../features/counter/counterSlice";
import { useEffect } from "react";
import { Box, CircularProgress } from "@mui/material";
type DashboardStats = {};

type GetDashboardResponse = {
  DashboardStats: DashboardStats;
  openRisks: number;
  overdueDeliverables: number;
  projectsAtRisk: number;
  totalProjects: number;
  dashboardStats: any;
  projects: [];
};

const Dashboard = () => {
  const { loading, error, data, refetch } =
    useQuery<GetDashboardResponse>(DASHBOARD_STATS);
  const {
    loading: dashboardProjectLoading,
    error: DashboardProjectError,
    data: DashboardProjectData,
    refetch: dashboardProjectReefetch,
  } = useQuery<GetDashboardResponse>(DASHBOARD_PROJECTS);
  const dispatch = useDispatch();
  const displayIconValue = useSelector(
    (state: RootState) => state.iconDisplay.value,
  );
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;
  const statsData = {
    totalProjects: data?.dashboardStats?.totalProjects,
    openRisks: data?.dashboardStats?.openRisks,
    overdueDeliverables: data?.dashboardStats?.overdueDeliverables,
    projectsAtRisk: data?.dashboardStats?.projectsAtRisk,
  };

  const tableHead = [
    "Project",
    "Progress",
    "Open-Risk",
    "Current-Stage",
    "Status",
  ];
  if (dashboardProjectLoading) {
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
  if (DashboardProjectError) {
    return <p>Error</p>;
  }

  const projects = DashboardProjectData?.projects;

  return (
    <>
      {/* <div>Dashboard</div> */}
      <StatsCards stats={statsData} />;
      <ProjectsTable
        classNameTr=""
        projects={projects}
        tableHeading={tableHead}
        showIcon={false}
        showCurrentStage={true}
      />
      ;
    </>
  );
};

export default Dashboard;
