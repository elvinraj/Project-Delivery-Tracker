import { gql } from "@apollo/client";

export const DASHBOARD_STATS = gql`
  query Dashboard {
    dashboardStats {
      openRisks
      overdueDeliverables
      projectsAtRisk
      totalProjects
    }
  }
`;

export const DASHBOARD_PROJECTS = gql`
  query DashboardProjects {
    projects {
      id
      name
      customerName
      openRisks
      progress
      status
      currentStage
    }
  }
`;
