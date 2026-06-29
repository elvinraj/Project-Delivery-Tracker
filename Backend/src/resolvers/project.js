const Project = require("../models/Project");
const { v4: uuidv4 } = require("uuid");
const evaluateRisk = require("../sservices/risjEngine");

const resolvers = {
  Query: {
    projects: async () => await Project.find(),

    project: async (_, { id }) => {
      const project = await Project.findById(id);

      if (!project) {
        throw new Error("Project not found");
      }
      return project;
    },
    dashboardStats: async () => {
      const projects = await Project.find();

      let totalProjects = projects.length;
      let openRisks = 0;
      let overdueDeliverables = 0;
      let projectsAtRisk = 0;

      projects.forEach((p) => {
        let atRisk = false;

        p.stages.forEach((s) => {
          s.deliverables.forEach((d) => {
            if (new Date(d.dueDate) < new Date() && d.status !== "COMPLETE") {
              overdueDeliverables++;
              openRisks++;
              atRisk = true;
            }

            if (d.mandatory && d.status !== "COMPLETE") {
              openRisks++;
              atRisk = true;
            }
          });
        });

        if (atRisk) projectsAtRisk++;
      });

      return {
        totalProjects,
        openRisks,
        overdueDeliverables,
        projectsAtRisk,
      };
    },
  },

  Mutation: {
    createProject: async (_, { name, customerName }) => {
      const stages = [
        "Discovery",
        "Design",
        "Development",
        "Testing",
        "Deployment",
      ].map((s, i) => ({
        //Need to commentout the below d to avoid error
        //stages logic can be implemented in the frontend
        // _id: uuidv4(),
        name: s,
        order: i,
        deliverables: [],
      }));

      const project = new Project({
        name,
        customerName,
        stages,
      });
      console.log("create project data", project);
      return await project.save();
    },

    addDeliverable: async (
      _,
      { projectId, stageId, name, dueDate, mandatory },
    ) => {
      const project = await Project.findById(projectId);
      const stage = project?.stages?.id(stageId);

      const deliverable = {
        //Need to commentout the below d to avoid error
        // _id: uuidv4(),
        name,
        dueDate,
        mandatory,
        status: "NOT_STARTED",
      };
      console.log("stage*****", stage);
      console.log("deliverable*****", deliverable?.name);

      stage?.deliverables?.push(deliverable);
      await project.save();
      console.log("project******", project);
      return deliverable;
    },

    updateDeliverableStatus: async (
      _,
      { projectId, stageId, deliverableId, status },
    ) => {
      const project = await Project.findById(projectId);
      const stage = project.stages.id(stageId);
      const deliverable = stage.deliverables.id(deliverableId);

      deliverable.status = status;

      evaluateRisk(project, deliverable);

      await project.save();

      return deliverable;
    },
  },
};

module.exports = resolvers;
