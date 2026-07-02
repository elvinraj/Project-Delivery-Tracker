import { gql } from "@apollo/client";

// GET ALL
export const GET_PROJECTS = gql`
  query Projects {
    projects {
      id
      name
      customerName
      description
      startDate
      dueDate
      progress
      status
      currentStage
      stages {
        id
        name
        deliverables {
          id
          name
          status
          dueDate
          mandatory
        }
      }

      risks {
        id
        title
        status
      }
    }
  }
`;

// GET BY ID
export const GET_PROJECT_BY_ID = gql`
  query Project($projectId: ID!) {
    project(id: $projectId) {
      id
      name
      customerName
      description
      startDate
      dueDate
      progress
      status
      currentStage

      stages {
        id
        name
        deliverables {
          id
          name
          status
          dueDate
          mandatory
        }
      }

      risks {
        id
        deliverableId
        severity
        status
      }
    }
  }
`;

// ADD
export const CREATE_PROJECT = gql`
  mutation CreateProject(
    $name: String!
    $customerName: String!
    $description: String
    $startDate: String
    $dueDate: String
  ) {
    createProject(
      name: $name
      customerName: $customerName
      description: $description
      startDate: $startDate
      dueDate: $dueDate
    ) {
      id
      name
      customerName
      description
      startDate
      dueDate
    }
  }
`;
export const UPDATE_PROJECT = gql`
  mutation UpdateProject(
    $id: ID!
    $name: String
    $customerName: String
    $description: String
    $startDate: String
    $dueDate: String
  ) {
    updateProject(
      id: $id
      name: $name
      customerName: $customerName
      description: $description
      startDate: $startDate
      dueDate: $dueDate
    ) {
      id
      name
      status
      progress
    }
  }
`;

export const DELETE_PROJECT = gql`
  mutation Mutation($id: ID!) {
    deleteProject(id: $id) {
      success
      message
    }
  }
`;

export const ADD_DELIVERABLE = gql`
  mutation AddDeliverable(
    $projectId: ID!
    $stageId: ID!
    $name: String!
    $dueDate: String!
    $mandatory: Boolean! # $status: String!
  ) {
    addDeliverable(
      projectId: $projectId
      stageId: $stageId
      name: $name
      dueDate: $dueDate
      mandatory: $mandatory # status: $status:
    ) {
      id
      name
      dueDate
      status
      mandatory
    }
  }
`;

export const MOVE_DELIVERABLE = gql`
  mutation MoveDeliverable(
    $projectId: ID!
    $sourceStageId: ID!
    $destStageId: ID!
    $deliverableId: ID!
  ) {
    moveDeliverable(
      projectId: $projectId
      sourceStageId: $sourceStageId
      destStageId: $destStageId
      deliverableId: $deliverableId
    ) {
      id
    }
  }
`;
export const GET_RISKS = gql`
  query GetRisks {
    projects {
      id
      name

      risks {
        id
        title
        severity
        status
        deliverableId
        projectId
      }

      stages {
        id
        name
        deliverables {
          id
          name
        }
      }
    }
  }
`;
export const UPDATE_DELIVERABLE = gql`
  mutation UpdateDeliverable(
    $projectId: ID!
    $stageId: ID!
    $deliverableId: ID!
    $name: String
    $description: String
    $dueDate: String
    $status: String
    $mandatory: Boolean
  ) {
    updateDeliverable(
      projectId: $projectId
      stageId: $stageId
      deliverableId: $deliverableId
      name: $name
      description: $description
      dueDate: $dueDate
      status: $status
      mandatory: $mandatory
    ) {
      id
      name
      status
      dueDate
      mandatory
    }
  }
`;
export const DELETE_DELIVERABLE = gql`
  mutation DeleteDeliverable(
    $projectId: ID!
    $stageId: ID!
    $deliverableId: ID!
  ) {
    deleteDeliverable(
      projectId: $projectId
      stageId: $stageId
      deliverableId: $deliverableId
    ) {
      success
      message
    }
  }
`;
