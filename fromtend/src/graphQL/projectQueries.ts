import { gql } from "@apollo/client";

// GET ALL
export const GET_PROJECTS = gql`
  query Projects {
    projects {
      id
      name
      customerName
      stages {
        id
        name
        deliverables {
          id
        }
      }
      risks {
        title
        severity
        status
        id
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
      stages {
        id
        name
        deliverables {
          status
          name
          dueDate
        }
      }
      risks {
        deliverableId
        id
        projectId
        severity
        status
      }
    }
  }
`;

// ADD
export const CREATE_PROJECT = gql`
  mutation CreateProject($name: String!, $customerName: String!) {
    createProject(name: $name, customerName: $customerName) {
      id
      name
      customerName
    }
  }
`;
export const ADD_DELIVERABLE = gql`
  mutation AddDeliverable(
    $projectId: ID!
    $stageId: ID!
    $name: String!
    $dueDate: String!
    $mandatory: Boolean!
  ) {
    addDeliverable(
      projectId: $projectId
      stageId: $stageId
      name: $name
      dueDate: $dueDate
      mandatory: $mandatory
    ) {
      projectId
      stageId
      name
      dueDate
      mandatory
    }
  }
`;
// UPDATE
// export const UPDATE_PROJECT = gql`
//   mutation UpdateUser($id: ID!, $name: String, $email: String) {
//     updateUser(id: $id, name: $name, email: $email) {
//       id
//       name
//       email
//     }
//   }
// `;

// DELETE
// export const DELETE_USER = gql`
//   mutation DeleteUser($id: ID!) {
//     deleteUser(id: $id)
//   }
// `;
