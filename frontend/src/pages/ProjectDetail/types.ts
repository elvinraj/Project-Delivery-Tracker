export type DeliverableStatus = "IN_PROGRESS" | "COMPLETE" | "PENDING";

export interface Risk {
  riskId: string;
  title: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  deliverableId: string;
  status: "OPEN" | "CLOSED";
}

export interface Deliverable {
  _id: string;
  name: string;
  status: string;
  dueDate?: string;
}

export interface Stage {
  _id: string;
  name: string;
  deliverables: Deliverable[];
}

export interface Project {
  id: string;
  name: string;
  stages: Stage[];
  risks?: {
    deliverableId: string;
  }[];
}

// Kanban types / UI Layer

export interface KanbanItem {
  description: string;
  dueDate: string;
  mandatory: boolean;
  id: string;
  title: string;
  status: DeliverableStatus;
  riskCount: number;
}

export interface Column {
  name: string;
  items: KanbanItem[];
}

export type Columns = Record<string, Column>;
