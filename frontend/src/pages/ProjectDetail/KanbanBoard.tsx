import { useEffect, useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DragOverlay } from "@dnd-kit/core";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { Box } from "@mui/material";

import type { Project, Columns, KanbanItem } from "./types";
import { buildColumns } from "./buildColumns";
import KanbanCard from "./KanbanCard";
import { useDroppable } from "@dnd-kit/core";
import TaskDialog from "./TaskDialigue";
import { useMutation } from "@apollo/client/react";
import {
  ADD_DELIVERABLE,
  MOVE_DELIVERABLE,
} from "../../graphQL/projectQueries";

const Column = ({ colId, col, children }: any) => {
  const { setNodeRef } = useDroppable({
    id: colId, // 🔥 IMPORTANT
  });

  return <Box ref={setNodeRef}>{children}</Box>;
};

interface Props {
  project: Project;
}

const KanbanBoard: React.FC<Props> = ({ project }) => {
  const [columns, setColumns] = useState<Columns>({});
  const [activeItem, setActiveItem] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<KanbanItem | null>(null);
  const [selectedColId, setSelectedColId] = useState<string | null>(null);
  const [moveDeliverable] = useMutation(MOVE_DELIVERABLE);
  const [addDeliverable] = useMutation(ADD_DELIVERABLE);

  useEffect(() => {
    if (project?.stages) {
      setColumns(buildColumns(project));
    }
  }, [project]);

  //ui/ux
  const handleDragStart = (event: any) => {
    const { active } = event;

    for (const col of Object.values(columns)) {
      const found = col.items.find((i) => i.id === active.id);
      if (found) {
        setActiveItem(found);
        break;
      }
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    let sourceCol: string | null = null;
    let targetCol: string | null = null;

    // find source column
    Object.entries(columns).forEach(([colId, col]) => {
      if (col.items.find((i) => i.id === active.id)) {
        sourceCol = colId;
      }
    });

    // detect drop target
    if (columns[over.id]) {
      targetCol = over.id as string;
    } else {
      Object.entries(columns).forEach(([colId, col]) => {
        if (col.items.find((i) => i.id === over.id)) {
          targetCol = colId;
        }
      });
    }

    if (!sourceCol || !targetCol) return;

    // ❌ prevent same column move
    if (sourceCol === targetCol) return;

    const item = columns[sourceCol].items.find((i) => i.id === active.id);
    if (!item) return;

    // ✅ UI update (optimistic)
    setColumns((prev) => ({
      ...prev,
      [sourceCol!]: {
        ...prev[sourceCol!],
        items: prev[sourceCol!].items.filter((i) => i.id !== active.id),
      },
      [targetCol!]: {
        ...prev[targetCol!],
        items: [...prev[targetCol!].items, item],
      },
    }));

    try {
      // 🔥 API CALL
      await moveDeliverable({
        variables: {
          projectId: project.id, // ✅ IMPORTANT
          sourceStageId: sourceCol,
          destStageId: targetCol,
          deliverableId: active.id,
        },
      });
    } catch (error) {
      console.error("Move failed:", error);

      // ❗ rollback UI if API fails
      setColumns(buildColumns(project));
    }

    setActiveItem(null);
  };

  const handleAddClick = (colId: string) => {
    setSelectedColId(colId);
    setSelectedItem(null); // 🔥 no item → add mode
    setDialogOpen(true);
  };
  const handleEditClick = (item: KanbanItem, colId: string) => {
    setSelectedItem(item);
    setSelectedColId(colId);
    setDialogOpen(true);
  };

  // const handleSubmitTask = (item: KanbanItem) => {
  //   if (!selectedColId) return;

  //   setColumns((prev) => {
  //     const exists = prev[selectedColId].items.some((i) => i.id === item.id);

  //     return {
  //       ...prev,
  //       [selectedColId]: {
  //         ...prev[selectedColId],
  //         items: exists
  //           ? prev[selectedColId].items.map((i) =>
  //               i.id === item.id ? item : i,
  //             )
  //           : [...prev[selectedColId].items, item],
  //       },
  //     };
  //   });
  // };

  const handleSubmitTask = async (item: KanbanItem) => {
    if (!selectedColId) return;

    // ✅ VALIDATION
    if (!item.title.trim()) {
      alert("Title is required");
      return;
    }

    if (!item.dueDate) {
      alert("Due date is required");
      return;
    }

    try {
      const res = await addDeliverable({
        variables: {
          projectId: project.id,
          stageId: selectedColId,
          name: item.title,
          description: item.description,
          dueDate: item.dueDate, // ✅ must be YYYY-MM-DD
          mandatory: item.mandatory,
        },
      });

      const newItem = res.data.addDeliverable;

      // ✅ Update UI with backend ID (VERY IMPORTANT)
      setColumns((prev) => ({
        ...prev,
        [selectedColId]: {
          ...prev[selectedColId],
          items: [
            ...prev[selectedColId].items,
            {
              id: newItem.id,
              title: newItem.name,
              status: newItem.status,
              riskCount: 0,
            },
          ],
        },
      }));
    } catch (err) {
      console.error("Add failed:", err);
    }
  };
  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Box
        sx={{
          display: "flex",
          gap: 2,
          p: 2,
          overflow: "auto",
          minHeight: 500,
        }}
      >
        {Object.entries(columns).map(([colId, col]) => (
          <Column key={colId} colId={colId} col={col}>
            <Button onClick={() => handleAddClick(colId)}>
              + Add Deliverable
            </Button>
            <Card
              sx={{
                minWidth: 280,
                borderRadius: 3,
                backgroundColor: "#f0f9ff",
                border: "1px solid #bae6fd",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                transition: "all 0.2s ease",

                "&:hover": {
                  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                  transform: "translateY(-3px)",
                },
              }}
            >
              <CardContent>
                <Typography variant="h6">{col.name}</Typography>
              </CardContent>

              <Box sx={{ p: 2 }}>
                <SortableContext
                  items={col.items.map((i) => i.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {col.items.map((item) => (
                    <KanbanCard
                      key={item.id}
                      item={item}
                      onClick={() => handleEditClick(item, colId)}
                    />
                  ))}
                </SortableContext>
              </Box>
            </Card>
          </Column>
        ))}
        <DragOverlay>
          {activeItem ? (
            <Box sx={{ width: 260 }}>
              <KanbanCard item={activeItem} />
            </Box>
          ) : null}
        </DragOverlay>
      </Box>
      <TaskDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmitTask}
        item={selectedItem}
      />
    </DndContext>
  );
};

export default KanbanBoard;
