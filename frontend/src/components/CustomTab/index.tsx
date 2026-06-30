import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CustomBoard from "../CustonBoard.tsx/index.tsx";
import {
  GET_PROJECTS,
  //   GET_PROJECT_BY_ID,
} from "../../graphQL/projectQueries.ts";
import { useQuery } from "@apollo/client/react";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

export default function CustomTab() {
  const [value, setValue] = React.useState(0);

  const { loading, error, data, refetch } = useQuery<any>(GET_PROJECTS);
  //   const {
  //     loading: projectLoading,
  //     error: projectError,
  //     data: projectData,
  //   } = useQuery<any>(GET_PROJECT_BY_ID);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;
  console.log(data, "projectData");
  console.log(value, "value");
  return (
    <Box sx={{ display: "flex" }}>
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        sx={{ borderRight: 1, borderColor: "divider", minWidth: 220 }}
      >
        {data?.projects.map((item: any, index: number) => {
          return (
            <Tab
              key={item.id}
              label={item.name}
              value={index}
              {...a11yProps(index)}
            />
          );
        })}
      </Tabs>

      <Box sx={{ flex: 1, p: 2 }}>
        {data?.projects.map((item: any, index: number) => {
          return (
            <TabPanel key={item.id} value={value} index={index}>
              <Typography variant="h5">{item.name}</Typography>
              <Typography>ID: {item.id}</Typography>
            </TabPanel>
          );
        })}
      </Box>
    </Box>
  );
}
