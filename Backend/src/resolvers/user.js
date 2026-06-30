const User = require("../models/User");

const resolvers = {
  Query: {
    users: async () => await User.find(),

    user: async (_, { id }) => {
      const user = await User.findById(id);

      if (!user) {
        throw new Error("User not found");
      }

      return user;
    },
  },

  Mutation: {
    addUser: async (_, { name, email }) => {
      const user = new User({ name, email });
      return await user.save();
    },
    updateUser: async (_, { id, name, email }) => {
      const updatedUser = await User.findByIdAndUpdate(
        id,
        { name, email },
        { new: true }, // returns updated doc
      );
      return updatedUser;
    },

    deleteUser: async (_, { id }) => {
      await User.findByIdAndDelete(id);
      return "user deleted Successfully";
    },
  },
};

module.exports = resolvers;
