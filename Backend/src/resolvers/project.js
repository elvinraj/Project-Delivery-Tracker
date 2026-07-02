const Project = require("../models/Project");
const { v4: uuidv4 } = require("uuid");
const evaluateRisk = require("../sservices/risjEngine");

//Each Project Progess Logic
const calculateProjectProgress = (project) => {
  let total = 0;
  let completed = 0;

  project.stages.forEach((stage) => {
    stage.deliverables.forEach((d) => {
      total++;

      if (d.status === "COMPLETE") {
        completed++;
      }
    });
  });

  if (total === 0) return 0;

  return Math.round((completed / total) * 100);
};

//Project Open Risks Logic
const getOpenRisksCount = (project) => {
  if (!project.risks) return 0;

  return project.risks.filter((r) => r.status === "OPEN").length;
};

//Project Status Logic
const getProjectStatus = (project) => {
  const openRisks = getOpenRisksCount(project);

  if (openRisks > 0) return "AT_RISK";

  return "HEALTHY";
};

const getCurrentStage = (project) => {
  if (!project?.stages) return "N/A";

  // ✅ STEP 1: Sort stages (VERY IMPORTANT)
  const sortedStages = [...project.stages].sort((a, b) => a.order - b.order);

  // ✅ STEP 2: Track deliverable → earliest stage
  const deliverableStageMap = {};

  sortedStages.forEach((stage, index) => {
    stage.deliverables?.forEach((d) => {
      if (!deliverableStageMap[d.id]) {
        deliverableStageMap[d.id] = index;
      }
    });
  });

  // ✅ STEP 3: Find current stage
  for (let i = 0; i < sortedStages.length; i++) {
    const stage = sortedStages[i];

    // filter deliverables that BELONG to this stage as earliest
    const validDeliverables = stage.deliverables?.filter(
      (d) => deliverableStageMap[d.id] === i,
    );

    // 👉 no valid deliverables → current stage
    if (!validDeliverables || validDeliverables.length === 0) {
      return stage.name;
    }

    const allCompleted = validDeliverables.every(
      (d) => d.status === "COMPLETE",
    );

    if (!allCompleted) {
      return stage.name;
    }
  }

  return "COMPLETED";
};

// Project Dates Logic
const getProjectDates = (project) => {
  let dates = [];

  project.stages.forEach((stage) => {
    stage.deliverables.forEach((d) => {
      if (d.dueDate) {
        dates.push(new Date(d.dueDate));
      }
    });
  });

  if (dates.length === 0) {
    return {
      startDate: null,
      dueDate: null,
    };
  }

  const startDate = new Date(Math.min(...dates));
  const dueDate = new Date(Math.max(...dates));

  return {
    startDate,
    dueDate,
  };
};

const formatDate = (date) => {
  if (!date) return null;
  return new Date(date).toISOString().split("T")[0];
};

//updating helper function
const transformProject = (project) => ({
  id: project._id.toString(),
  ...project.toObject(),

  risks: (project.risks || []).map((r) => ({
    id: r._id?.toString(), // ✅ FIX
    title: r.title,
    severity: r.severity,
    projectId: r.projectId?.toString(),
    deliverableId: r.deliverableId?.toString(),
    status: r.status,
  })),

  stages: project.stages.map((s) => ({
    id: s._id.toString(),
    name: s.name,
    order: s.order,
    deliverables: s.deliverables.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      description: d.description,
      dueDate: d.dueDate,
      mandatory: d.mandatory,
      status: d.status,
    })),
  })),

  progress: calculateProjectProgress(project),
  openRisks: getOpenRisksCount(project),
  status: getProjectStatus(project),
  currentStage: getCurrentStage(project),
  startDate: formatDate(project.startDate),
  dueDate: formatDate(project.dueDate),
});
const resolvers = {
  Query: {
    // projects: async () => await Project.find(),
    projects: async () => {
      const projects = await Project.find().sort({ createdAt: -1 });
      // console.log(projects, "projects");
      return projects.map(transformProject);
    },
    project: async (_, { id }) => {
      const project = await Project.findById(id);

      if (!project) {
        throw new Error("Project not found");
      }
      const { startDate, dueDate } = getProjectDates(project);
      return {
        id: project._id.toString(),
        ...project.toObject(),
        progress: calculateProjectProgress(project),
        openRisks: getOpenRisksCount(project),
        status: getProjectStatus(project),
        currentStage: getCurrentStage(project),
        startDate: formatDate(project.startDate),
        dueDate: formatDate(project.dueDate),
      };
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
  // Project: {
  //   id: (parent) => parent._id.toString(),
  // },

  // Stage: {
  //   id: (parent) => parent._id.toString(),
  // },

  // Deliverable: {
  //   id: (parent) => parent._id.toString(),
  // },
  Mutation: {
    createProject: async (
      _,
      { name, customerName, description, startDate, dueDate },
    ) => {
      const stages = [
        "Discovery",
        "Design",
        "Development",
        "Testing",
        "Deployment",
      ].map((s, i) => ({
        name: s,
        order: i,
        deliverables: [],
      }));

      //  validation
      if (startDate && dueDate && new Date(startDate) > new Date(dueDate)) {
        throw new Error("Start date cannot be after due date");
      }

      const project = new Project({
        name,
        customerName,
        description,
        startDate,
        dueDate,
        stages,
      });

      const savedProject = await project.save();
      return transformProject(savedProject);
    },

    // 🔄 UPDATE PROJECT (CLEAN VERSION)
    updateProject: async (
      _,
      { id, name, customerName, description, startDate, dueDate },
    ) => {
      // ✅ validation
      if (startDate && dueDate && new Date(startDate) > new Date(dueDate)) {
        throw new Error("Start date cannot be after due date");
      }

      const updateData = {};

      if (name !== undefined) updateData.name = name;
      if (customerName !== undefined) updateData.customerName = customerName;
      if (description !== undefined) updateData.description = description;
      if (startDate !== undefined) updateData.startDate = startDate;
      if (dueDate !== undefined) updateData.dueDate = dueDate;

      const updatedProject = await Project.findByIdAndUpdate(id, updateData, {
        new: true,
      });

      if (!updatedProject) {
        throw new Error("Project not found");
      }

      return transformProject(updatedProject);
    },

    // DELETE PROJECT
    deleteProject: async (_, { id }) => {
      const deleted = await Project.findByIdAndDelete(id);

      if (!deleted) {
        throw new Error("Project not found");
      }

      return {
        success: true,
        message: "Project deleted successfully",
      };
    },

    //Deliverable
    addDeliverable: async (
      _,
      { projectId, stageId, name, dueDate, mandatory },
    ) => {
      const project = await Project.findById(projectId);
      if (!project) throw new Error("Project not found");

      const stage = project.stages.id(stageId);
      if (!stage) throw new Error("Stage not found");

      // ✅ validation
      if (!name) throw new Error("Deliverable name is required");

      if (!dueDate || isNaN(new Date(dueDate))) {
        throw new Error("Valid dueDate is required");
      }

      // ✅ optional: prevent past date
      if (new Date(dueDate) < new Date()) {
        console.warn("Adding deliverable with past due date");
      }

      const deliverable = {
        name,
        dueDate,
        mandatory,
        status: "NOT_STARTED",
      };

      // ✅ push to stage
      stage.deliverables.push(deliverable);

      // ✅ get the newly added deliverable (important)
      const newDeliverable = stage.deliverables[stage.deliverables.length - 1];

      // ✅ evaluate risk immediately
      evaluateRisk(project, newDeliverable);

      await project.save();

      return newDeliverable;
    },

    moveDeliverable: async (
      _,
      { projectId, sourceStageId, destStageId, deliverableId },
    ) => {
      const project = await Project.findById(projectId);

      if (!project) throw new Error("Project not found");

      const sourceStage = project.stages.id(sourceStageId);
      const destStage = project.stages.id(destStageId);

      if (!sourceStage || !destStage) throw new Error("Stage not found");

      const deliverable = sourceStage.deliverables.id(deliverableId);

      if (!deliverable) throw new Error("Deliverable not found");

      // 🔥 REMOVE from source
      sourceStage.deliverables.pull(deliverableId);

      // 🔥 ADD to destination
      destStage.deliverables.push(deliverable);

      // ✅ STATUS LOGIC
      if (destStage.name === "Deployment") {
        deliverable.status = "COMPLETE";
      } else {
        deliverable.status = "IN_PROGRESS";
      }

      // ✅ Recalculate risk
      evaluateRisk(project, deliverable);

      await project.save();

      return project;
    },
  },
};

module.exports = resolvers;
