import ProjectsTable from "../../components/Table";
import StatsCards from "../../components/StatsCards";

const Dashboard = () => {
  const projects = [
    {
      id: "1",
      name: "E-Commerce Platform",
      progress: 45,
      openRisks: 2,
      currentStage: "Development",
      overdueDeliverables: 1,
    },
    {
      id: "2",
      name: "Banking App",
      progress: 85,
      openRisks: 0,
      currentStage: "Testing",
      overdueDeliverables: 0,
    },
    {
      id: "2",
      name: "WEather App",
      progress: 75,
      openRisks: 1,
      currentStage: "Testing",
      overdueDeliverables: 1,
    },
    {
      id: "2",
      name: "WEather App",
      progress: 75,
      openRisks: 1,
      currentStage: "Testing",
      overdueDeliverables: 1,
    },
    {
      id: "2",
      name: "WEather App",
      progress: 75,
      openRisks: 1,
      currentStage: "Testing",
      overdueDeliverables: 1,
    },
    {
      id: "2",
      name: "WEather App",
      progress: 75,
      openRisks: 1,
      currentStage: "Testing",
      overdueDeliverables: 1,
    },
    {
      id: "2",
      name: "WEather App",
      progress: 75,
      openRisks: 1,
      currentStage: "Testing",
      overdueDeliverables: 1,
    },
  ];
  const statsData = {
    totalProjects: 12,
    openRisks: 5,
    overdueDeliverables: 3,
    projectsAtRisk: 4,
  };

  const tableHead = [
    "Project",
    "Progress",
    "Open-Risk",
    "Current-Stage",
    "Status",
  ];
  return (
    <>
      {/* <div>Dashboard</div> */}
      <StatsCards stats={statsData} />;
      <ProjectsTable projects={projects} tableHeading={tableHead} />;
    </>
  );
};

export default Dashboard;
