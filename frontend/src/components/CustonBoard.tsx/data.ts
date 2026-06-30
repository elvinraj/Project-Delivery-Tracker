// ===================== TYPES =====================

export type Task = {
  id: string;
  title: string;
};

export type Column = {
  id: string;
  title: string;
  taskIds: string[];
};

export type KanbanData = {
  tasks: { [key: string]: Task };
  columns: { [key: string]: Column };
  columnOrder: string[];
};

// ===================== DUMMY PROJECTS =====================

export const dummyProjects = [
  {
    _id: "p1",
    name: "GreetKaro",
    customerName: "Arokee",
    stages: [
      {
        _id: "s1",
        name: "Discovery",
        order: 0,
        deliverables: [
          { id: "d1", name: "Requirement Gathering" },
          { id: "d2", name: "Stakeholder Meeting" },
        ],
      },
      {
        _id: "s2",
        name: "Design",
        order: 1,
        deliverables: [{ id: "d3", name: "Wireframes" }],
      },
    ],
    risks: [],
  },

  {
    _id: "p2",
    name: "ShopEasy",
    customerName: "Flipkart",
    stages: [
      {
        _id: "s3",
        name: "Development",
        order: 2,
        deliverables: [
          { id: "d4", name: "API Integration" },
          { id: "d5", name: "Payment Gateway" },
        ],
      },
    ],
    risks: [],
  },

  {
    _id: "p3",
    name: "EduTrack",
    customerName: "Byjus",
    stages: [
      {
        _id: "s4",
        name: "Testing",
        order: 3,
        deliverables: [{ id: "d6", name: "Unit Testing" }],
      },
    ],
    risks: [],
  },

  {
    _id: "p4",
    name: "HealthPlus",
    customerName: "Apollo",
    stages: [
      {
        _id: "s5",
        name: "Deployment",
        order: 4,
        deliverables: [{ id: "d7", name: "Server Setup" }],
      },
    ],
    risks: [],
  },
];

// ===================== BUILD KANBAN DATA =====================

const tasks: { [key: string]: Task } = {};
const columns: { [key: string]: Column } = {};
const columnOrder: string[] = [];

// Loop through every project
dummyProjects.forEach((project) => {
  // Sort stages by order
  const sortedStages = [...project.stages].sort((a, b) => a.order - b.order);

  sortedStages.forEach((stage) => {
    // --------------------------
    // Build Tasks
    // --------------------------
    stage.deliverables.forEach((deliverable) => {
      tasks[deliverable.id] = {
        id: deliverable.id,
        title: deliverable.name,
      };
    });

    // --------------------------
    // Build Columns
    // --------------------------
    columns[stage._id] = {
      id: stage._id,
      title: stage.name,
      taskIds: stage.deliverables.map((d) => d.id), // Use d.name if you want names instead
    };

    columnOrder.push(stage._id);
  });
});

// ===================== FINAL DATA =====================

export const initialData: KanbanData = {
  tasks,
  columns,
  columnOrder,
};
