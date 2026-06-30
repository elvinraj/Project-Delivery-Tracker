// import { ApolloClient, InMemoryCache } from "@apollo/client";

// export const client = new ApolloClient({
//   uri: "http://localhost:5000/graphql",
//   cache: new InMemoryCache(),
// });

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
const API = import.meta.env.VITE_API_URL;
const link = new HttpLink({
  uri: `${API}/graphql`,

  // uri: "http://localhost:5000/graphql",
});

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
