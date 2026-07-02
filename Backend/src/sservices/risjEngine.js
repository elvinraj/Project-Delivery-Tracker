const { v4: uuidv4 } = require("uuid");

const evaluateRisk = (project, deliverable) => {
  if (!project.risks) project.risks = [];

  // Remove existing risks for this deliverable (prevents duplicates)
  project.risks = project.risks.filter(
    (r) => r.deliverableId.toString() !== deliverable._id.toString(),
  );

  // Rule 1: Overdue
  if (
    new Date(deliverable.dueDate) < new Date() &&
    deliverable.status !== "COMPLETE"
  ) {
    project.risks.push({
      // _id: uuidv4(),
      projectId: project._id.toString(),
      title: "Overdue Deliverable",
      severity: "HIGH",
      deliverableId: deliverable._id.toString(),
      status: "OPEN",
    });
  }

  // Rule 2: Mandatory
  if (deliverable.mandatory && deliverable.status !== "COMPLETE") {
    project.risks.push({
      // _id: uuidv4(),
      projectId: project._id.toString(),
      title: "Mandatory Deliverable Missing",
      severity: "MEDIUM",
      deliverableId: deliverable._id.toString(),
      status: "OPEN",
    });
  }
};

module.exports = evaluateRisk;
