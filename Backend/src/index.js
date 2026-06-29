require("dotenv").config();
const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const cors = require("cors");

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = require("./config/db");
const typeDefs = require("./schema/typeDefs");
// const resolvers = require("./resolvers/user");
const resolvers = require("./resolvers/project");

const startServer = async () => {
  const app = express();

  app.use(cors());
  connectDB();

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  server.applyMiddleware({ app });

  app.listen(5000, () =>
    console.log(`Server running on http://localhost:5000${server.graphqlPath}`),
  );
};

startServer();
