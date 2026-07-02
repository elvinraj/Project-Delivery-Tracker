import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  CircularProgress,
  Paper,
} from "@mui/material";
import { useMemo } from "react";
import { GET_RISKS } from "../../graphQL/projectQueries";

/* ============================
   MAIN COMPONENT
============================ */
const RiskRegister = () => {
  const { data, loading, error } = useQuery(GET_RISKS);

  /* ============================
     🔥 FLATTEN RISKS (IMPORTANT)
  ============================ */
  const risks = useMemo(() => {
    if (!data?.projects) return [];

    const result: any[] = [];

    data.projects.forEach((project: any) => {
      project.risks?.forEach((risk: any) => {
        const deliverable = project.stages
          ?.flatMap((stage: any) => stage.deliverables)
          ?.find((d: any) => d.id === risk.deliverableId);

        result.push({
          id: risk.id,
          title: risk.title,
          severity: risk.severity,
          status: risk.status,
          projectName: project.name,
          deliverableName: deliverable?.name || "N/A",
        });
      });
    });

    return result;
  }, [data]);

  /* ============================
     LOADING / ERROR
  ============================ */
  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh", // 🔥 full screen height
        }}
      >
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" sx={{ mt: 4 }}>
        Error loading risks
      </Typography>
    );

  /* ============================
     COUNTS (DASHBOARD FEEL)
  ============================ */
  const total = risks.length;
  const open = risks.filter((r) => r.status === "OPEN").length;
  const high = risks.filter((r) => r.severity === "HIGH").length;
  const closed = risks.filter((r) => r.status === "CLOSED").length;

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* ============================
        HEADER
    ============================ */}
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        🚨 Risk Register
      </Typography>

      {/* ============================
        SUMMARY CARDS (Responsive)
    ============================ */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr 1fr",
            sm: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Paper sx={{ p: 2 }}>
          <Typography variant="caption">Total Risks</Typography>
          <Typography variant="h6">{total}</Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography variant="caption">Open</Typography>
          <Typography variant="h6" color="error">
            {open}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography variant="caption">High Severity</Typography>
          <Typography variant="h6" color="error">
            {high}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography variant="caption">Closed</Typography>
          <Typography variant="h6" color="success.main">
            {closed}
          </Typography>
        </Paper>
      </Box>

      {/* ============================
        TABLE (Responsive Scroll)
    ============================ */}
      <Paper sx={{ width: "100%", overflowX: "auto" }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>
                <b>Title</b>
              </TableCell>
              <TableCell>
                <b>Project</b>
              </TableCell>
              <TableCell>
                <b>Deliverable</b>
              </TableCell>
              <TableCell>
                <b>Severity</b>
              </TableCell>
              <TableCell>
                <b>Status</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {risks.map((risk) => {
              const isHigh = risk.severity === "HIGH";
              const isOpen = risk.status === "OPEN";

              return (
                <TableRow
                  key={risk.id}
                  sx={{
                    backgroundColor: isHigh && isOpen ? "#fdecea" : "inherit",
                    transition: "0.2s",
                    "&:hover": {
                      backgroundColor: "#f9f9f9",
                    },
                  }}
                >
                  <TableCell>
                    <Typography fontWeight={500}>{risk.title}</Typography>
                  </TableCell>

                  <TableCell>{risk.projectName}</TableCell>

                  <TableCell>{risk.deliverableName}</TableCell>

                  {/* 🔥 Severity */}
                  <TableCell>
                    <Chip
                      label={risk.severity}
                      color={isHigh ? "error" : "warning"}
                      size="small"
                    />
                  </TableCell>

                  {/* 🔥 Status */}
                  <TableCell>
                    <Chip
                      label={risk.status}
                      color={isOpen ? "error" : "success"}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>

      {/* ============================
        EMPTY STATE
    ============================ */}
      {risks.length === 0 && (
        <Typography sx={{ mt: 3, textAlign: "center" }}>
          No risks found ✅
        </Typography>
      )}
    </Box>
  );
};

export default RiskRegister;
