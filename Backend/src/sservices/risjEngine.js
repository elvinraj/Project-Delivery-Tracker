const { v4: uuidv4 } = require("uuid");

const evaluateRisk = (project, deliverable) => {
  if (!project.risks) project.risks = [];

  // Rule 1: Overdue
  if (
    new Date(deliverable.dueDate) < new Date() &&
    deliverable.status !== "COMPLETE"
  ) {
    project.risks.push({
      // _id: uuidv4(),
      title: "Overdue Deliverable",
      severity: "HIGH",
      deliverableId: deliverable._id,
      status: "OPEN",
    });
  }

  // Rule 2: Mandatory
  if (deliverable.mandatory && deliverable.status !== "COMPLETE") {
    project.risks.push({
      // _id: uuidv4(),
      title: "Mandatory Deliverable Missing",
      severity: "MEDIUM",
      deliverableId: deliverable._id,
      status: "OPEN",
    });
  }
};

module.exports = evaluateRisk;
