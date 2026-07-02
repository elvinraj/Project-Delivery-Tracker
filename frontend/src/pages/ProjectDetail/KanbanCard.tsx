import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { Paper, Typography, Chip, Box, Badge } from "@mui/material";

import type { KanbanItem } from "./types";

interface Props {
  item: KanbanItem;
}

const getStatusColor = (status: KanbanItem["status"]) => {
  switch (status) {
    case "COMPLETE":
      return "success";
    case "IN_PROGRESS":
      return "warning";
    default:
      return "default";
  }
};

const KanbanCard: React.FC<Props> = ({ item }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Paper
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      sx={{ p: 2, mb: 2, cursor: "grab", ...style }}
      elevation={3}
    >
      <Box sx={{ display: "block", justifyContent: "space-between" }}>
        <Box></Box>
        <Badge badgeContent={item.riskCount} color="error">
          <Typography>{item.title}</Typography>
        </Badge>
        <Chip
          label={item.status}
          color={getStatusColor(item.status)}
          size="small"
        />
      </Box>
    </Paper>
  );
};

export default KanbanCard;
