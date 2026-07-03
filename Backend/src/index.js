require("dotenv").config();
const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const cors = require("cors");

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = require("./config/db");
const typeDefs = require("./schema/typeDefs");
const resolvers = require("./resolvers/project");

const startServer = async () => {
  const app = express();

  app.use(cors());
  connectDB();

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  server.applyMiddleware({ app });

  const PORT = process.env.PORT || 5000;

  // Health check for Azure
  app.get("/", (req, res) => {
    res.send("API is running...");
  });

  app.listen(PORT, "0.0.0.0", () =>
    console.log(`Server running on port ${PORT}${server.graphqlPath}`),
  );
};

startServer();
