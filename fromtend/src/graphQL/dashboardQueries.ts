import { gql } from "@apollo/client";

export const GET_DASHBOARD = gql`
  query GetDashboard {
    dashboardStats {
      totalProjects
      openRisks
      overdueDeliverables
      projectsAtRisk
    }

    projects {
      id
      name
      stages {
        id
        name
        deliverables {
          id
          status
        }
      }
      risks {
        id
        status
      }
    }
  }
`;
