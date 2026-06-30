import * as React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

type Stats = {
  totalProjects: number;
  openRisks: number;
  overdueDeliverables: number;
  projectsAtRisk: number;
};

type Props = {
  stats: Stats;
};

const StatsCards: React.FC<Props> = ({ stats }) => {
  const items = [
    {
      label: "Total Projects",
      value: stats.totalProjects,
      color: "#1976d2",
    },
    {
      label: "Open Risks",
      value: stats.openRisks,
      color: "#d32f2f",
    },
    {
      label: "Overdue",
      value: stats.overdueDeliverables,
      color: "#ed6c02",
    },
    {
      label: "Project At Risk",
      value: stats.projectsAtRisk,
      color: "#9c27b0",
    },
  ];

  return (
    <Grid container spacing={3}>
      {items.map((item, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Card
            elevation={3}
            sx={{
              minWidth: 4,
              borderLeft: `6px solid ${item.color}`,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <CardContent>
              <Typography
                sx={{ justifySelf: "start" }}
                variant="subtitle2"
                color="text.secondary"
                gutterBottom
              >
                {item.label}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography sx={{ variant: "h4", fontWeight: "bold" }}>
                  {item.value}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;
