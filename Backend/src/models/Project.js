const mongoose = require("mongoose");

// ---------------- DELIVERABLE ----------------
const DeliverableSchema = new mongoose.Schema({
  name: String,
  description: String,
  // dueDate: Date,
  dueDate: String,
  mandatory: Boolean,
  status: {
    type: String,
    enum: ["NOT_STARTED", "IN_PROGRESS", "COMPLETE"],
    default: "NOT_STARTED",
  },
});

// ---------------- STAGE ----------------
const StageSchema = new mongoose.Schema({
  name: String,
  order: Number,
  deliverables: [DeliverableSchema],
});

// ---------------- RISK ----------------
// const RiskSchema = new mongoose.Schema({
//   title: String,
//   severity: {
//     type: String,
//     enum: ["HIGH", "MEDIUM"],
//   },
//   deliverableId: String,
//   status: {
//     type: String,
//     enum: ["OPEN", "CLOSED"],
//     default: "OPEN",
//   },
// });
const RiskSchema = new mongoose.Schema({
  title: String,
  severity: {
    type: String,
    enum: ["HIGH", "MEDIUM"],
  },
  projectId: String,
  deliverableId: String,
  status: {
    type: String,
    enum: ["OPEN", "CLOSED"],
    default: "OPEN",
  },
});
// ---------------- PROJECT ----------------
const ProjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    customerName: { type: String, required: true },
    description: String,
    startDate: Date,
    dueDate: Date,

    stages: [StageSchema],
    risks: [RiskSchema],
  },
  { timestamps: true },
);
// Index for newest projects first
ProjectSchema.index({ createdAt: -1 });
module.exports = mongoose.model("Project", ProjectSchema);
