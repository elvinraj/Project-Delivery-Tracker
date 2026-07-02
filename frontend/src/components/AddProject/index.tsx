import { useState } from "react";
import { TextField, Grid, Button, Box, Typography } from "@mui/material";

const AddProject = ({ onClose, onSubmit, initialData }: any) => {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    customerName: initialData?.customerName || "",
    startDate: initialData?.startDate || "",
    dueDate: initialData?.dueDate || "",
    description: initialData?.description || "",
  });

  const [errors, setErrors] = useState<any>({});

  // handle input change
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // validation
  const validate = () => {
    let temp: any = {};

    if (!form.name) temp.name = "Project Name is required";
    if (!form.customerName) temp.customerName = "Customer Name is required";
    if (!form.startDate) temp.startDate = "Start Date is required";
    if (!form.dueDate) temp.dueDate = "End Date is required";

    if (
      form.startDate &&
      form.dueDate &&
      new Date(form.startDate) > new Date(form.dueDate)
    ) {
      temp.dueDate = "End Date must be after Start Date";
    }

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // submit
  const handleSubmit = () => {
    if (!validate()) return;

    onSubmit(form); // send to parent (GraphQL call)
  };

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            label="Project Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            size="small"
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            label="Customer Name"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            size="small"
            fullWidth
            error={!!errors.customerName}
            helperText={errors.customerName}
          />
        </Grid>

        <Grid item xs={6}>
          <Typography>Start Date</Typography>
          <TextField
            label=""
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            size="small"
            fullWidth
            InputLabelProps={{ shrink: true }}
            error={!!errors.startDate}
            helperText={errors.startDate}
          />
        </Grid>

        <Grid item xs={6}>
          <Typography>End Date</Typography>
          <TextField
            label=""
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            size="small"
            fullWidth
            InputLabelProps={{ shrink: true }}
            error={!!errors.dueDate}
            helperText={errors.dueDate}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            size="small"
            fullWidth
            multiline
            rows={3}
          />
        </Grid>

        {/* Buttons */}
        <Grid item xs={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 3,
            }}
          >
            {/* Cancel */}
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                px: 3,
                py: 1,
                fontWeight: 500,
                borderColor: "#cbd5e1",
                color: "#475569",
                transition: "all 0.2s ease",

                "&:hover": {
                  borderColor: "#94a3b8",
                  backgroundColor: "#f1f5f9",
                },
              }}
            >
              Cancel
            </Button>

            {/* Add */}
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                px: 3,
                py: 1,
                fontWeight: 600,
                background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
                boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
                transition: "all 0.25s ease",

                "&:hover": {
                  background: "linear-gradient(90deg, #2563eb, #0891b2)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 6px 18px rgba(59,130,246,0.4)",
                },
              }}
            >
              Add
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AddProject;
