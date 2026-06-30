import { gql } from "@apollo/client";

// GET ALL
export const GET_USERS = gql`
  query {
    users {
      id
      name
      email
    }
  }
`;

// GET BY ID
export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
`;

// ADD
export const ADD_USER = gql`
  mutation AddUser($name: String, $email: String) {
    addUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

// UPDATE
export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String, $email: String) {
    updateUser(id: $id, name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

// DELETE
export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;
