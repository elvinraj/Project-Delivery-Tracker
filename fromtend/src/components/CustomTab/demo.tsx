import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { red } from "@mui/material/colors";
import ProjectDetail from "../../pages/ProjectDetail/demodemo/index.ts";
import CustomBoard from "../CustonBoard.tsx/index.tsx";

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

export default function CustomTabs({
  value,

  onChange,
  onClick,
}: any) {
  console.log("value", value);

  return (
    <Box
      // className={`${tabContainerClassName}`}
      sx={{
        flexGrow: 1,
        bgcolor: "background.paper",
        display: "flex",
        height: 400,
      }}
    >
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={onChange}
        onClick={onClick}
        aria-label="Vertical tabs example"
        sx={{ borderRight: 1, borderColor: "divider" }}
      >
        {projectList?.map((item: any, e: any) => {
          return (
            <Tab
              label={item?.name}
              {...a11yProps(value)}
              // onClick={() => setValue(item?.id)}
              sx={{ alignItems: "start", minWidth: 40 }}
            />
          );
        })}
      </Tabs>
      {projectDetails?.map((item: any) => {
        return (
          <TabPanel value={value} index={item?.id}>
            {item?.projectDetail}
            {/* <CustomBoard /> */}
          </TabPanel>
        );
      })}

      {/* <TabPanel value={value} index={0}>
        Project One
      </TabPanel>
      <TabPanel value={value} index={1}>
        Project Two
      </TabPanel>
      <TabPanel value={value} index={2}>
        Project Three
      </TabPanel>
      <TabPanel value={value} index={3}>
        Project Four
      </TabPanel>
      <TabPanel value={value} index={4}>
        Project Five
      </TabPanel>
      <TabPanel value={value} index={5}>
        Project Six
      </TabPanel>
      <TabPanel value={value} index={6}>
        Project Seven
      </TabPanel> */}
    </Box>
  );
}
