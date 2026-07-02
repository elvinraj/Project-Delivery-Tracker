import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
} from "@mui/material";

import type { KanbanItem } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (item: KanbanItem) => void;
  item?: KanbanItem | null; // 🔥 if present → edit mode
}

const TaskDialog: React.FC<Props> = ({ open, onClose, onSubmit, item }) => {
  const isEdit = !!item;

  const [form, setForm] = useState<KanbanItem>({
    id: "",
    title: "",
    riskCount: 0,
    description: "",
    dueDate: "",
    mandatory: false,
    status: "PENDING",
  });

  useEffect(() => {
    if (item) {
      setForm(item);
    } else {
      setForm({
        id: crypto.randomUUID(),
        title: "",
        riskCount: 0,
        description: "",
        dueDate: "",
        mandatory: false,
        status: "PENDING",
      });
    }
  }, [item, open]);

  const handleChange = (key: string, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    onSubmit(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      {" "}
      <DialogTitle>
        {isEdit ? "Edit Deliverable" : "Add Deliverable"}{" "}
      </DialogTitle>
      <DialogContent>
        <TextField
          label="Title"
          fullWidth
          margin="normal"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={form.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        <Box sx={{ display: "block" }}>
          <Typography sx={{ mb: -2 }}>Due Date :</Typography>

          <TextField
            type="date"
            label=""
            fullWidth
            placeholder=""
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={form.dueDate || ""}
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
        </Box>
        <TextField
          select
          label="Status"
          fullWidth
          margin="normal"
          value={form.status || "PENDING"}
          onChange={(e) => handleChange("status", e.target.value)}
        >
          <MenuItem value="PENDING">Pending</MenuItem>
          <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
          <MenuItem value="COMPLETE">Complete</MenuItem>
        </TextField>

        <FormControlLabel
          control={
            <Checkbox
              checked={form.mandatory || false}
              onChange={(e) => handleChange("mandatory", e.target.checked)}
            />
          }
          label="Mandatory"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!form.title.trim()}
        >
          {isEdit ? "Save" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskDialog;
