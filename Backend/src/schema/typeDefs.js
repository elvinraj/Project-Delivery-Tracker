const { gql } = require("apollo-server-express");

const typeDefs = gql`
  # ------------------ ENUMS ------------------
  enum DeliverableStatus {
    NOT_STARTED
    IN_PROGRESS
    COMPLETE
  }

  enum Severity {
    HIGH
    MEDIUM
  }

  enum RiskStatus {
    OPEN
    CLOSED
  }

  # ------------------ Types ------------------

  type Deliverable {
    id: ID!
    name: String!
    description: String
    dueDate: String!
    mandatory: Boolean!
    # status: DeliverableStatus!
    status: String
  }

  type Stage {
    id: ID!
    name: String!
    order: Int
    deliverables: [Deliverable]
  }

  type Risk {
    id: ID!
    title: String!
    severity: Severity!
    projectId: ID!
    deliverableId: ID!
    status: RiskStatus!
  }
  type Project {
    id: ID!
    name: String!
    customerName: String!
    description: String
    startDate: String
    targetDate: String
    stages: [Stage]
    risks: [Risk]
  }
  type DashboardStats {
    totalProjects: Int
    openRisks: Int
    overdueDeliverables: Int
    projectsAtRisk: Int
  }

  # ------------------ USER ------------------
  type User {
    id: ID!
    name: String
    email: String
  }

  # ------------------ RISK ------------------

  enum Severity {
    HIGH
    MEDIUM
  }

  enum RiskStatus {
    OPEN
    CLOSED
  }

  # ------------------ QUERIES ------------------
  type Query {
    users: [User]
    user(id: ID!): User
    projects: [Project]
    project(id: ID!): Project
    risks(status: RiskStatus): [Risk]
    dashboardStats: DashboardStats
  }

  # ------------------ MUTATIONS ------------------
  type Mutation {
    addUser(name: String, email: String): User
    updateUser(id: ID!, name: String, email: String): User
    deleteUser(id: ID!): String

    # Project Mutations
    createProject(
      name: String!
      customerName: String!
      description: String
      startDate: String
      targetDate: String
    ): Project

    deleteProject(id: ID!): String

    addDeliverable(
      projectId: ID!
      stageId: ID!
      name: String!
      description: String
      dueDate: String!
      mandatory: Boolean!
    ): Deliverable

    updateDeliverableStatus(
      projectId: ID!
      stageId: ID!
      deliverableId: ID!
      # status: DeliverableStatus!
      status: String
    ): Deliverable

    updateRiskStatus(id: ID!, status: RiskStatus!): Risk
  }
`;

module.exports = typeDefs;
